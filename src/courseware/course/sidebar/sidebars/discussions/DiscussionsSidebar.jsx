import { useContext, useLayoutEffect, useRef } from 'react';
import classNames from 'classnames';
import { ensureConfig, getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';

import { useModel } from '@src/generic/model-store';
import SidebarBase from '../../common/SidebarBase';
import SidebarContext from '../../SidebarContext';
import { ID } from './DiscussionsTrigger';

import messages from './messages';

ensureConfig(['DISCUSSIONS_MFE_BASE_URL']);

const DiscussionsSidebar = () => {
  const intl = useIntl();
  const {
    unitId,
    courseId,
    currentSidebar,
    shouldDisplayFullScreen,
  } = useContext(SidebarContext);
  const topic = useModel('discussionTopics', unitId);
  const discussionsUrl = `${getConfig().DISCUSSIONS_MFE_BASE_URL}/${courseId}/category/${unitId}`;

  const frameRef = useRef(null);
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || currentSidebar !== ID || shouldDisplayFullScreen) {
      return undefined;
    }
    const fit = () => {
      const top = Math.max(0, frame.getBoundingClientRect().top);
      frame.style.height = `${Math.max(window.innerHeight / 2, window.innerHeight - top - 1)}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(document.body);
    window.addEventListener('resize', fit);
    window.addEventListener('scroll', fit, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
      window.removeEventListener('scroll', fit);
      frame.style.removeProperty('height');
    };
  }, [currentSidebar, shouldDisplayFullScreen, topic?.id, topic?.enabledInContext]);

  if (!topic?.id || !topic?.enabledInContext) {
    return null;
  }

  return (
    <SidebarBase
      title={intl.formatMessage(messages.discussionsTitle)}
      ariaLabel={intl.formatMessage(messages.discussionsTitle)}
      sidebarId={ID}
      width="45rem"
      showTitleBar={false}
      className={classNames('discussion-tray', {
        'ml-4': !shouldDisplayFullScreen,
      })}
    >
      <iframe
        ref={frameRef}
        src={`${discussionsUrl}?inContextSidebar`}
        className="d-flex w-100 border-0 discussions-sidebar-frame"
        title={intl.formatMessage(messages.discussionsTitle)}
        allow="clipboard-write"
        loading="lazy"
      />
    </SidebarBase>
  );
};

DiscussionsSidebar.Trigger = DiscussionsSidebar;
DiscussionsSidebar.ID = ID;

export default DiscussionsSidebar;
