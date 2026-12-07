/**
 * Copyright (C) 2026 Robbo <https://robbo.ru>
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Part of the Robbo Open edX MFE overrides. See NOTICE at repository root.
 *
 * A link to a course that the course APIs answer with 404. The LMS gives no difference between a course
 * that does not exist and one hidden from this user: catalog visibility «none» opens the course metadata
 * only to the course team and enrolled learners (`can_see_about_page` in lms/djangoapps/courseware/access.py).
 * A guest goes to sign in (or register) and comes back to the same link; a signed-in user who still gets
 * 404 sees «course not found or open only to enrolled learners» instead of the generic load error.
 */
import { getAuthenticatedUser, redirectToLogin } from '@edx/frontend-platform/auth';

/** True for a rejected course API request that the LMS answered with 404. */
export const isCourseNotFound = (error) => (
  error?.response?.status === 404 || error?.customAttributes?.httpErrorStatus === 404
);

/** Sends a guest to the sign-in page with `next` set to the current address; true if it did. */
export const redirectGuestToLogin = () => {
  if (getAuthenticatedUser()) {
    return false;
  }
  redirectToLogin(global.location.href);
  return true;
};
