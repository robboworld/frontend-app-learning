import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  failure: {
    id: 'learning.loading.failure',
    defaultMessage: 'There was an error loading this course.',
    description: 'Can be because internet connection or any technical other reason',
  },
  robboCourseNotFound: {
    id: 'robbo.course.notFound',
    defaultMessage: 'This course was not found or is open only to learners enrolled in it.',
    description: 'Robbo: shown instead of the load error when the course APIs answer 404 for a signed-in user (no such course, or a hidden course the user is not enrolled in)',
  },
  robboCourseNotFoundInvite: {
    id: 'robbo.course.notFound.invite',
    defaultMessage: 'If your teacher sent you an invitation link, open it.',
    description: 'Robbo: second line under robbo.course.notFound — how to get into a hidden course',
  },
  robboCourseNotFoundMyCourses: {
    id: 'robbo.course.notFound.myCourses',
    defaultMessage: 'My courses',
    description: 'Robbo: button under robbo.course.notFound that opens the learner dashboard',
  },
  loading: {
    id: 'learning.loading',
    defaultMessage: 'Loading course page…',
    description: 'When content of the course is still loading...etc',
  },
});

export default messages;
