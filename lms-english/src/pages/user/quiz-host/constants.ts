export const QUIZ_HOST_INITIAL_VALUES = {
  mode: 0,
  startMode: 0,
  questionAdvanceMode: 0,
  hostCanForceNext: true,
  allowLateJoin: true,
  timePerQuestionSec: 20,
};

export const SESSION_MODE_OPTIONS = [
  { label: 'Live', value: 0 },
  { label: 'Practice', value: 1 },
];

export const START_MODE_OPTIONS = [
  { label: 'Thủ công (host bấm Start)', value: 0 },
  { label: 'Tự động theo giờ', value: 1 },
];

export const ADVANCE_MODE_OPTIONS = [
  { label: 'Tự động theo timer', value: 0 },
  { label: 'Thủ công (host next)', value: 1 },
];
