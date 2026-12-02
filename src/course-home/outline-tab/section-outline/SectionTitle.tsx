import React from 'react';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Icon } from '@openedx/paragon';
import { CheckCircle, CheckCircleOutline, DisabledVisible } from '@openedx/paragon/icons';

import messages from '../messages';

interface Props {
  complete: boolean;
  hideFromTOC: boolean;
  title: string;
}

const SectionTitle: React.FC<Props> = ({ complete, hideFromTOC, title }) => {
  const intl = useIntl();
  return (
    <div className="d-flex row w-100 m-0">
      <div className="col-auto p-0">
        {complete ? (
          <Icon
            src={CheckCircle}
            className="float-left mt-1 text-success"
            aria-hidden="true"
            svgAttrs={{ 'aria-label': intl.formatMessage(messages.completedSection) }}
            size="sm"
          />
        ) : (
          <Icon
            src={CheckCircleOutline}
            className="float-left mt-1 text-gray-400"
            aria-hidden="true"
            svgAttrs={{ 'aria-label': intl.formatMessage(messages.incompleteSection) }}
            size="sm"
          />
        )}
      </div>
      {/* Robbo: the title takes the rest of the row (was col-7 + a col-6 span: a third of the card on phones,
          words broken mid-word and a col padding that indented the first line). */}
      <div className="col ml-3 p-0 font-weight-bold text-dark-500 text-break">
        <span className="align-middle">{title}</span>
        <span className="sr-only">
          , {intl.formatMessage(complete ? messages.completedSection : messages.incompleteSection)}
        </span>
      </div>
      {hideFromTOC && (
      <div className="row">
        {hideFromTOC && (
          <span className="small d-flex align-content-end">
            <Icon className="mr-2" src={DisabledVisible} data-testid="hide-from-toc-section-icon" />
            <span data-testid="hide-from-toc-section-text">
              {intl.formatMessage(messages.hiddenSection)}
            </span>
          </span>
        )}
      </div>
      )}
    </div>
  );
};

export default SectionTitle;
