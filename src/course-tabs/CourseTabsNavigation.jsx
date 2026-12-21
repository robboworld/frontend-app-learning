import React from 'react';
import PropTypes from 'prop-types';
import { useIntl } from '@edx/frontend-platform/i18n';
import classNames from 'classnames';

import { getLocalizedCourseTabTitle } from './courseTabTitleMessages';
import { VERIFIED_TAB_SLUG } from './buildNavigationTabs';
import messages from './messages';
import Tabs from '../generic/tabs/Tabs';
import { CoursewareSearch, CoursewareSearchToggle } from '../course-home/courseware-search';
import { useCoursewareSearchState } from '../course-home/courseware-search/hooks';

const CourseTabsNavigation = ({
  activeTabSlug, className, tabs,
}) => {
  const intl = useIntl();
  const { show } = useCoursewareSearchState();

  return (
    <div id="courseTabsNavigation" className={classNames('course-tabs-navigation', className)}>
      <div className="container-xl">
        <div className="nav-bar">
          <div className="nav-menu">
            <Tabs
              className="nav-underline-tabs"
              aria-label={intl.formatMessage(messages.courseMaterial)}
            >
              {tabs.map(({
                url, title, slug, pendingReports,
              }) => (
                <a
                  key={slug}
                  id={slug === 'dates' ? 'courseHome-datesTabLink' : undefined}
                  className={classNames('nav-item flex-shrink-0 nav-link', {
                    active: slug === activeTabSlug,
                    'course-tabs-navigation__verified-tab': slug === VERIFIED_TAB_SLUG,
                  })}
                  href={url}
                >
                  {getLocalizedCourseTabTitle(intl.formatMessage, slug, title)}
                  {slug === 'discussion' && pendingReports > 0 && (
                  <span
                    className="badge badge-danger rounded-pill ml-1"
                    title={intl.formatMessage(messages.pendingReports, { count: pendingReports })}
                  >
                    <span aria-hidden="true">{pendingReports}</span>
                    <span className="sr-only">{intl.formatMessage(messages.pendingReports, { count: pendingReports })}</span>
                  </span>
                  )}
                </a>
              ))}
            </Tabs>
          </div>
          <div className="search-toggle">
            <CoursewareSearchToggle />
          </div>
        </div>
      </div>
      {show && <CoursewareSearch />}
    </div>
  );
};

CourseTabsNavigation.propTypes = {
  activeTabSlug: PropTypes.string,
  className: PropTypes.string,
  tabs: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string.isRequired,
    slug: PropTypes.string.isRequired,
    pendingReports: PropTypes.number,
    url: PropTypes.string.isRequired,
  })).isRequired,
};

CourseTabsNavigation.defaultProps = {
  activeTabSlug: undefined,
  className: null,
};

export default CourseTabsNavigation;
