const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function validateEmail(email) {
  if (!email.trim()) {
    return 'Enter your email address';
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    return 'Enter a valid email address, like name@example.com';
  }
  return '';
}

// Same rules as server/src/validations/auth.validation.js, so users see problems before submitting.
function validateNewPassword(password) {
  if (password.length < MIN_PASSWORD_LENGTH) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters`;
  }
  if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
    return 'Include at least one letter and one number';
  }
  return '';
}

function withoutEmptyMessages(errors) {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
}

export function validateLoginForm({ email, password }) {
  return withoutEmptyMessages({
    email: validateEmail(email),
    password: password ? '' : 'Enter your password',
  });
}

export function validateRegisterForm({ name, email, password }) {
  return withoutEmptyMessages({
    name: name.trim().length >= 2 ? '' : 'Enter your full name',
    email: validateEmail(email),
    password: validateNewPassword(password),
  });
}
