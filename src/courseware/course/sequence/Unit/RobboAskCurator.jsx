/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Part of the Robbo Open edX MFE overrides. See NOTICE at repository root.
 *
 * «Спросить куратора» under a unit: opens the learner's conversation with the curators of the course
 * (LMS lms/djangoapps/robbo_curator_chat) with this unit attached to the next message. Shown only when
 * the course has the «Вопрос куратору» tab and not to the course team: curators have the tab too, but it
 * leads them to their queue. «Просмотр как учащийся» clears isStaff, so the button shows as for a learner.
 */
import PropTypes from 'prop-types';
import { useIntl } from '@edx/frontend-platform/i18n';
import { Button } from '@openedx/paragon';
import { Forum } from '@openedx/paragon/icons';

import { useModel } from '@src/generic/model-store';

import messages from '../messages';

export const CURATOR_TAB_SLUG = 'robbo_curator_chat';

const RobboAskCurator = ({ courseId, unitId }) => {
  const { formatMessage } = useIntl();
  const { tabs = [], isStaff } = useModel('courseHomeMeta', courseId) || {};
  const tab = tabs.find(({ slug }) => slug === CURATOR_TAB_SLUG);
  if (!tab?.url || isStaff) {
    return null;
  }
  const url = new URL(tab.url, window.location.href);
  url.searchParams.set('block', unitId);
  return (
    <div className="robbo-ask-curator d-flex flex-wrap align-items-center justify-content-end px-2">
      <span className="text-gray-700 small">{formatMessage(messages.robboAskCuratorHint)}</span>
      <Button as="a" href={url.toString()} variant="outline-primary" size="sm" iconBefore={Forum}>
        {formatMessage(messages.robboAskCurator)}
      </Button>
    </div>
  );
};

RobboAskCurator.propTypes = {
  courseId: PropTypes.string.isRequired,
  unitId: PropTypes.string.isRequired,
};

export default RobboAskCurator;
