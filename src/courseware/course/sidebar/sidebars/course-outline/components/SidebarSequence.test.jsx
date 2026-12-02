import { MemoryRouter } from 'react-router-dom';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppProvider } from '@edx/frontend-platform/react';
import { IntlProvider } from '@edx/frontend-platform/i18n';

import courseOutlineMessages from '@src/course-home/outline-tab/messages';
import { initializeMockApp, initializeTestStore } from '@src/setupTest';
import SidebarContext from '../../../SidebarContext';
import messages from '../messages';
import SidebarSequence from './SidebarSequence';

initializeMockApp();

describe('<SidebarSequence />', () => {
  let courseId;
  let store;
  let sequence;
  let unit;
  const sequenceDescription = 'sequence test description';
  let mockData;

  const initTestStore = async (options) => {
    store = await initializeTestStore(options);
    const state = store.getState();
    courseId = state.courseware.courseId;
    let activeSequenceId = '';
    [activeSequenceId] = Object.keys(state.courseware.courseOutline.sequences);
    sequence = state.courseware.courseOutline.sequences[activeSequenceId];
    const unitId = sequence.unitIds[0];
    unit = state.courseware.courseOutline.units[unitId];

    mockData = {
      toggleSidebar: jest.fn(),
    };
  };

  function renderWithProvider(props = {}) {
    const { container } = render(
      <AppProvider store={store} wrapWithRouter={false}>
        <IntlProvider locale="en">
          <SidebarContext.Provider value={{ ...mockData }}>
            <MemoryRouter>
              <SidebarSequence
                courseId={courseId}
                defaultOpen={false}
                sequence={sequence}
                activeUnitId={sequence.unitIds[0]}
                {...props}
              />
            </MemoryRouter>
          </SidebarContext.Provider>
        </IntlProvider>
      </AppProvider>,
    );
    return container;
  }

  it('renders correctly when sequence is collapsed and incomplete', async () => {
    await initTestStore();
    renderWithProvider();

    expect(screen.getByText(sequence.title)).toBeInTheDocument();
    expect(screen.queryByText(sequenceDescription)).not.toBeInTheDocument();
    expect(screen.getByText(`, ${courseOutlineMessages.incompleteAssignment.defaultMessage}`)).toBeInTheDocument();
    expect(screen.queryByText(unit.title)).not.toBeInTheDocument();
  });

  // Robbo: the screen-reader label follows the icon — an empty subsection is `complete` in the API but drawn
  // as not started, so it must not be announced as «Completed».
  it('announces an empty subsection as incomplete, like its icon', async () => {
    await initTestStore();
    renderWithProvider({
      sequence: {
        ...sequence,
        unitIds: [],
        complete: true,
        completionStat: { completed: 0, total: 0 },
      },
    });

    expect(screen.getByTestId('completion-solid-icon')).toBeInTheDocument();
    expect(screen.getByText(`, ${courseOutlineMessages.incompleteAssignment.defaultMessage}`)).toBeInTheDocument();
  });

  it('renders correctly when sequence is not collapsed and complete', async () => {
    const user = userEvent.setup();
    await initTestStore();
    renderWithProvider({
      defaultOpen: true,
      sequence: {
        ...sequence,
        specialExamInfo: sequenceDescription,
        complete: true,
        completionStat: { completed: sequence.unitIds.length, total: sequence.unitIds.length },
      },
    });

    expect(screen.getByText(sequence.title)).toBeInTheDocument();
    expect(screen.getByText(sequenceDescription)).toBeInTheDocument();
    expect(screen.getByText(`, ${courseOutlineMessages.completedAssignment.defaultMessage}`)).toBeInTheDocument();
    expect(screen.getByText(unit.title)).toBeInTheDocument();
    expect(screen.getByText(`, ${messages.incompleteUnit.defaultMessage}`)).toBeInTheDocument();

    await user.click(screen.getByText(sequence.title));
    await waitFor(() => {
      expect(screen.queryByText(unit.title)).not.toBeInTheDocument();
      expect(screen.queryByText(`, ${messages.incompleteUnit.defaultMessage}`)).not.toBeInTheDocument();
    });
  });
});
