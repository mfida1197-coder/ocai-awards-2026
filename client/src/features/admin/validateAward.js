const MIN_TITLE_LENGTH = 3;
const MIN_TEXT_LENGTH = 10;

// Mirrors server/src/validations/award.validation.js.
export function validateAward({ title, description, eligibilityCriteria }) {
  const errors = {};
  if (title.trim().length < MIN_TITLE_LENGTH) {
    errors.title = `Use at least ${MIN_TITLE_LENGTH} characters`;
  }
  if (description.trim().length < MIN_TEXT_LENGTH) {
    errors.description = `Use at least ${MIN_TEXT_LENGTH} characters`;
  }
  if (eligibilityCriteria.trim().length < MIN_TEXT_LENGTH) {
    errors.eligibilityCriteria = `Use at least ${MIN_TEXT_LENGTH} characters`;
  }
  return errors;
}
