import { MINOR_AGE_GROUP } from '../../utils/constants';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[0-9\s-]{7,20}$/;
const MIN_BIOGRAPHY_LENGTH = 30;

function isValidWebAddress(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateGuardian(values, errors) {
  if (values.ageGroup !== MINOR_AGE_GROUP) {
    return;
  }
  if (!values.guardianName.trim()) {
    errors.guardianName = "Enter the parent or guardian's name";
  }
  if (!PHONE_PATTERN.test(values.guardianContact.trim())) {
    errors.guardianContact = "Enter the parent or guardian's phone number";
  }
}

// Mirrors server/src/validations/nomination.validation.js; the server still has the final say.
export function validateNomination(values) {
  const errors = {};

  if (!values.award) {
    errors.award = 'Choose an award category';
  }
  if (values.nomineeName.trim().length < 2) {
    errors.nomineeName = "Enter the nominee's full name";
  }
  if (!EMAIL_PATTERN.test(values.nomineeEmail.trim())) {
    errors.nomineeEmail = 'Enter a valid email address';
  }
  if (!PHONE_PATTERN.test(values.nomineePhone.trim())) {
    errors.nomineePhone = 'Enter a valid mobile number, for example +92 300 1234567';
  }
  if (!values.ageGroup) {
    errors.ageGroup = 'Choose an age group';
  }
  if (values.socialProfileUrl.trim() && !isValidWebAddress(values.socialProfileUrl.trim())) {
    errors.socialProfileUrl = 'Enter a full link starting with https://';
  }
  if (values.biography.trim().length < MIN_BIOGRAPHY_LENGTH) {
    errors.biography = `Write at least ${MIN_BIOGRAPHY_LENGTH} characters about the nominee`;
  }

  validateGuardian(values, errors);
  return errors;
}

export function toNominationPayload(values) {
  const payload = {
    nominateFor: values.nominateFor,
    award: values.award,
    nomineeName: values.nomineeName.trim(),
    nomineeEmail: values.nomineeEmail.trim(),
    nomineePhone: values.nomineePhone.trim(),
    ageGroup: values.ageGroup,
    socialProfileUrl: values.socialProfileUrl.trim(),
    biography: values.biography.trim(),
  };

  if (values.ageGroup === MINOR_AGE_GROUP) {
    payload.guardianName = values.guardianName.trim();
    payload.guardianContact = values.guardianContact.trim();
  }
  return payload;
}
