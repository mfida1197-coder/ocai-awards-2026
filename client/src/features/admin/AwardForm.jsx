import { useState } from 'react';
import Alert from '../../components/Alert';
import FormField from '../../components/FormField';
import { useFormFields } from '../../hooks/useFormFields';
import { validateAward } from './validateAward';

const EMPTY_AWARD = { title: '', description: '', eligibilityCriteria: '' };

export default function AwardForm({ award, serverError, isSaving, onSubmit, onCancel }) {
  const { values, handleChange } = useFormFields({
    title: award?.title ?? EMPTY_AWARD.title,
    description: award?.description ?? EMPTY_AWARD.description,
    eligibilityCriteria: award?.eligibilityCriteria ?? EMPTY_AWARD.eligibilityCriteria,
  });
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateAward(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      eligibilityCriteria: values.eligibilityCriteria.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {serverError && <Alert>{serverError}</Alert>}
      <FormField id="title" label="Title" required error={errors.title}>
        <input
          id="title"
          name="title"
          className="input"
          value={values.title}
          onChange={handleChange}
          aria-invalid={Boolean(errors.title)}
          aria-describedby="title-error"
        />
      </FormField>
      <FormField id="description" label="Description" required error={errors.description}>
        <textarea
          id="description"
          name="description"
          className="textarea"
          maxLength={1000}
          value={values.description}
          onChange={handleChange}
          aria-invalid={Boolean(errors.description)}
          aria-describedby="description-error"
        />
      </FormField>
      <FormField
        id="eligibilityCriteria"
        label="Eligibility criteria"
        required
        error={errors.eligibilityCriteria}
      >
        <textarea
          id="eligibilityCriteria"
          name="eligibilityCriteria"
          className="textarea"
          maxLength={1000}
          value={values.eligibilityCriteria}
          onChange={handleChange}
          aria-invalid={Boolean(errors.eligibilityCriteria)}
          aria-describedby="eligibilityCriteria-error"
        />
      </FormField>
      <div className="toolbar">
        <button type="button" className="button button-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="button button-primary" disabled={isSaving}>
          {isSaving ? 'Saving…' : 'Save award'}
        </button>
      </div>
    </form>
  );
}
