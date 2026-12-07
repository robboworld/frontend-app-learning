import React from 'react';
import PropTypes from 'prop-types';
import { getConfig } from '@edx/frontend-platform';
import { useIntl } from '@edx/frontend-platform/i18n';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

import { Button, Toast } from '@openedx/paragon';
import HeaderSlot from '../plugin-slots/HeaderSlot';
import { RobboFooter } from '../robbo-layout';
import PageLoading from '../generic/PageLoading';
import { getAccessDeniedRedirectUrl } from '../shared/access';
import { useModel } from '../generic/model-store';

import genericMessages from '../generic/messages';
import messages from './messages';
import LoadedTabPage from './LoadedTabPage';
import { setCallToActionToast } from '../course-home/data/slice';
import LaunchCourseHomeTourButton from '../product-tours/newUserCourseHomeTour/LaunchCourseHomeTourButton';

const TabPage = (props) => {
  const intl = useIntl();
  const {
    activeTabSlug,
    courseId,
    courseStatus,
    metadataModel,
  } = props;
  const {
    toastBodyLink,
    toastBodyText,
    toastHeader,
  } = useSelector(state => state.courseHome);
  const dispatch = useDispatch();
  const {
    courseAccess,
    number,
    org,
    start,
    title,
  } = useModel('courseHomeMeta', courseId);
  // Modifications Copyright (C) 2026 Robbo. See NOTICE at repository root.
  // The course APIs answered 404 (src/shared/robbo-course-not-found.js); the flag lives in the slice that
  // loaded the page: `courseHome` for courseHomeMeta, `courseware` for coursewareMeta.
  const courseNotFound = useSelector(state => !!state[metadataModel?.replace(/Meta$/, '')]?.courseNotFound);
  const showCourseNotFound = courseStatus === 'failed' && courseNotFound;

  if (courseStatus === 'denied') {
    const redirectUrl = getAccessDeniedRedirectUrl(courseId, activeTabSlug, courseAccess, start);
    if (redirectUrl) {
      return (<Navigate to={redirectUrl} replace />);
    }
  }

  return (
    <>
      {['loaded', 'denied'].includes(courseStatus) && (
        <>
          <Toast
            action={toastBodyText ? {
              label: toastBodyText,
              href: toastBodyLink,
            } : null}
            closeLabel={intl.formatMessage(genericMessages.close)}
            onClose={() => dispatch(setCallToActionToast({ header: '', link: null, link_text: null }))}
            show={!!(toastHeader)}
          >
            {toastHeader}
          </Toast>
          {metadataModel === 'courseHomeMeta' && (<LaunchCourseHomeTourButton srOnly />)}
        </>
      )}

      <HeaderSlot courseOrg={org} courseNumber={number} courseTitle={title} />

      {courseStatus === 'loading' && (
        <PageLoading srMessage={intl.formatMessage(messages.loading)} />
      )}

      {['loaded', 'denied'].includes(courseStatus) && (
        <LoadedTabPage {...props} />
      )}

      {/* Robbo: no such course, or a hidden course the signed-in user is not enrolled in. */}
      {showCourseNotFound && (
        <div className="robbo-course-not-found text-center py-5 px-3 mx-auto">
          <p>{intl.formatMessage(messages.robboCourseNotFound)}</p>
          <p>{intl.formatMessage(messages.robboCourseNotFoundInvite)}</p>
          <Button
            as="a"
            href={`${getConfig().LMS_BASE_URL}/dashboard`}
            variant="brand"
            className="robbo-course-not-found__btn"
          >
            {intl.formatMessage(messages.robboCourseNotFoundMyCourses)}
          </Button>
        </div>
      )}

      {/* courseStatus 'failed' and any other unexpected course status. */}
      {(!['loading', 'loaded', 'denied'].includes(courseStatus)) && !showCourseNotFound && (
        <p className="text-center py-5 mx-auto" style={{ maxWidth: '30em' }}>
          {intl.formatMessage(messages.failure)}
        </p>
      )}
      <RobboFooter />
    </>
  );
};

TabPage.defaultProps = {
  courseId: null,
  unitId: null,
};

TabPage.propTypes = {
  activeTabSlug: PropTypes.string.isRequired,
  courseId: PropTypes.string,
  courseStatus: PropTypes.string.isRequired,
  metadataModel: PropTypes.string.isRequired,
  unitId: PropTypes.string,
};

export default TabPage;
