import { AGE_GROUP_OPTIONS } from './constants';

export function formatAgeGroup(ageGroup) {
  const option = AGE_GROUP_OPTIONS.find((candidate) => candidate.value === ageGroup);
  return option ? option.label : ageGroup;
}
