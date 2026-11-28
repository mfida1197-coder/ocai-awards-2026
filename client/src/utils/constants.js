// Mirrors server/src/models/constants.js — the server stays the source of truth.
export const MAX_NOMINATION_CATEGORIES = 2;
export const MINOR_AGE_GROUP = '8-17';

export const AGE_GROUP_OPTIONS = [
  { value: '8-17', label: '8–17 years' },
  { value: '18-25', label: '18–25 years' },
  { value: '26-40', label: '26–40 years' },
  { value: '41+', label: '41 years and over' },
];

export const NOMINATION_STATUSES = ['Pending', 'Accepted', 'Rejected'];

export const CATEGORY_LIMIT_MESSAGE =
  "You've already nominated in two categories — that's the maximum.";
