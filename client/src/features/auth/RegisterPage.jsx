import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { usePageTitle } from '../../hooks/usePageTitle';
import Alert from '../../components/Alert';
import FormField from '../../components/FormField';
import AuthLayout from './AuthLayout';
import { useFormFields } from '../../hooks/useFormFields';
import { validateRegisterForm } from './validateAuthForm';

export default function RegisterPage() {
  usePageTitle('Create an account');
  const { register } = useAuth();
  const navigate = useNavigate();
  const { values, handleChange } = useFormFields({ name: '', email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const errors = validateRegisterForm(values);
    setFieldErrors(errors);
    setFormError('');
    if (Object.keys(errors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await register(values);
      navigate('/', { replace: true });
    } catch (error) {
      setFormError(error.message);
      setIsSubmitting(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Join the 2026 awards"
      title="Create your account"
      subtitle="Register to nominate someone — or yourself — for OCAI Awards 2026."
      footer={
        <>
          Already registered? <Link to="/login">Log in</Link>
        </>
      }
    >
      {formError && <Alert>{formError}</Alert>}
      <form onSubmit={handleSubmit} noValidate>
        <FormField id="name" label="Full name" required error={fieldErrors.name}>
          <input
            id="name"
            name="name"
            className="input"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby="name-error"
          />
        </FormField>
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
        <FormField
          id="password"
          label="Password"
          required
          hint="At least 8 characters, with a letter and a number."
          error={fieldErrors.password}
        >
          <input
            id="password"
            name="password"
            type="password"
            className="input"
            autoComplete="new-password"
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
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthLayout>
  );
}
