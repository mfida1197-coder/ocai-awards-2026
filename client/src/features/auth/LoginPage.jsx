import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { usePageTitle } from '../../hooks/usePageTitle';
import Alert from '../../components/Alert';
import FormField from '../../components/FormField';
import AuthLayout from './AuthLayout';
import DemoCredentials from './DemoCredentials';
import { useFormFields } from '../../hooks/useFormFields';
import { validateLoginForm } from './validateAuthForm';

function landingPathFor(user, requestedPath) {
  if (requestedPath) {
    return requestedPath;
  }
  return user.role === 'admin' ? '/admin' : '/';
}

export default function LoginPage() {
  usePageTitle('Log in');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { values, setValues, handleChange } = useFormFields({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function fillDemoAccount(account) {
    setValues({ email: account.email, password: account.password });
    setFieldErrors({});
    setFormError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validateLoginForm(values);
    setFieldErrors(errors);
    setFormError('');
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const user = await login(values);
      navigate(landingPathFor(user, location.state?.from), { replace: true });
    } catch (error) {
      setFormError(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Members & awards team"
      title="Welcome back"
      subtitle="Log in to submit and track your nominations."
      footer={
        <>
          New here? <Link to="/register">Create an account</Link>
        </>
      }
    >
      {formError && <Alert>{formError}</Alert>}
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="email" label="Email address" required error={fieldErrors.email}>
          <input
            id="email"
            name="email"
            type="email"
            className="input"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby="email-error"
          />
        </FormField>
        <FormField id="password" label="Password" required error={fieldErrors.password}>
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby="password-error"
          />
        </FormField>
        <button
          type="submit"
          className="button button-primary button-block"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <DemoCredentials onSelect={fillDemoAccount} />
    </AuthLayout>
  );
}
