import { useState } from 'react';
import Alert from '../../components/Alert';
import FormField from '../../components/FormField';
import { useFormFields } from '../../hooks/useFormFields';
import {
  AGE_GROUP_OPTIONS,
  CATEGORY_LIMIT_MESSAGE,
  MAX_NOMINATION_CATEGORIES,
  MINOR_AGE_GROUP,
} from '../../utils/constants';
import GuardianFields from './GuardianFields';
import NomineeTypeToggle from './NomineeTypeToggle';
import { toNominationPayload, validateNomination } from './validateNomination';
import styles from './NominationForm.module.css';

const MAX_BIOGRAPHY_LENGTH = 1000;

function isOverCategoryLimit(awardId, nominatedAwardIds) {
  if (!awardId || nominatedAwardIds.includes(awardId)) {
    return false;
  }
  return nominatedAwardIds.length >= MAX_NOMINATION_CATEGORIES;
}

export default function NominationForm({
  awards,
  initialAwardId,
  currentUser,
  nominatedAwardIds,
  serverError,
  isSubmitting,
  onSubmit,
}) {
  const { values, setValues, handleChange } = useFormFields({
    nominateFor: 'someone',
    award: initialAwardId,
    nomineeName: '',
    nomineeEmail: '',
    nomineePhone: '',
    ageGroup: '',
    socialProfileUrl: '',
    biography: '',
    guardianName: '',
    guardianContact: '',
  });
  const [errors, setErrors] = useState({});

  const isSelf = values.nominateFor === 'self';
  const needsGuardian = values.ageGroup === MINOR_AGE_GROUP;
  const categoryLimitReached = isOverCategoryLimit(values.award, nominatedAwardIds);

  function handleNomineeTypeChange(nominateFor) {
    const isSelfNomination = nominateFor === 'self';
    setValues((current) => ({
      ...current,
      nominateFor,
      nomineeName: isSelfNomination ? currentUser.name : '',
      nomineeEmail: isSelfNomination ? currentUser.email : '',
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateNomination(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0 || categoryLimitReached) {
      return;
    }
    onSubmit(toNominationPayload(values));
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {serverError && <Alert>{serverError}</Alert>}

      <h2 className={styles.sectionTitle}>
        <span className={styles.step}>1</span>
        <span>Who are you nominating?</span>
      </h2>
      <NomineeTypeToggle value={values.nominateFor} onChange={handleNomineeTypeChange} />

      <FormField
        id="award"
        label="Award category"
        required
        error={categoryLimitReached ? CATEGORY_LIMIT_MESSAGE : errors.award}
      >
        <select
          id="award"
          name="award"
          className="select"
          value={values.award}
          onChange={handleChange}
          aria-invalid={Boolean(errors.award) || categoryLimitReached}
          aria-describedby="award-error"
        >
          <option value="">Choose a category</option>
          {awards.map((award) => (
            <option key={award._id} value={award._id}>
              {award.title}
            </option>
          ))}
        </select>
      </FormField>

      <div className={styles.twoColumns}>
        <FormField id="nomineeName" label="Nominee name" required error={errors.nomineeName}>
          <input
            id="nomineeName"
            name="nomineeName"
            className="input"
            value={values.nomineeName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.nomineeName)}
            aria-describedby="nomineeName-error"
          />
        </FormField>
        <FormField
          id="nomineeEmail"
          label="Email address"
          required
          hint={isSelf ? 'Self-nominations use your account email.' : undefined}
          error={errors.nomineeEmail}
        >
          <input
            id="nomineeEmail"
            name="nomineeEmail"
            type="email"
            className="input"
            value={values.nomineeEmail}
            onChange={handleChange}
            readOnly={isSelf}
            aria-invalid={Boolean(errors.nomineeEmail)}
            aria-describedby="nomineeEmail-error"
          />
        </FormField>
      </div>

      <h2 className={styles.sectionTitle}>
        <span className={styles.step}>2</span>
        <span>About the nominee</span>
      </h2>
      <div className={styles.twoColumns}>
        <FormField id="ageGroup" label="Age group" required error={errors.ageGroup}>
          <select
            id="ageGroup"
            name="ageGroup"
            className="select"
            value={values.ageGroup}
            onChange={handleChange}
            aria-invalid={Boolean(errors.ageGroup)}
            aria-describedby="ageGroup-error"
          >
            <option value="">Choose an age group</option>
            {AGE_GROUP_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>
        <FormField id="nomineePhone" label="Mobile number" required error={errors.nomineePhone}>
          <input
            id="nomineePhone"
            name="nomineePhone"
            type="tel"
            className="input"
            placeholder="+92 300 1234567"
            value={values.nomineePhone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.nomineePhone)}
            aria-describedby="nomineePhone-error"
          />
        </FormField>
      </div>

      {needsGuardian && <GuardianFields values={values} errors={errors} onChange={handleChange} />}

      <FormField
        id="socialProfileUrl"
        label="Social media profile"
        hint="Optional — a LinkedIn, Instagram or portfolio link."
        error={errors.socialProfileUrl}
      >
        <input
          id="socialProfileUrl"
          name="socialProfileUrl"
          type="url"
          className="input"
          placeholder="https://"
          value={values.socialProfileUrl}
          onChange={handleChange}
          aria-invalid={Boolean(errors.socialProfileUrl)}
          aria-describedby="socialProfileUrl-error"
        />
      </FormField>

      <FormField
        id="biography"
        label="Introduction or short biography"
        required
        hint={`${values.biography.length} / ${MAX_BIOGRAPHY_LENGTH} characters`}
        error={errors.biography}
      >
        <textarea
          id="biography"
          name="biography"
          className="textarea"
          maxLength={MAX_BIOGRAPHY_LENGTH}
          value={values.biography}
          onChange={handleChange}
          aria-invalid={Boolean(errors.biography)}
          aria-describedby="biography-error"
        />
      </FormField>

      <button
        type="submit"
        className="button button-primary button-block"
        disabled={isSubmitting || categoryLimitReached}
      >
        {isSubmitting ? 'Submitting…' : 'Submit nomination'}
      </button>
    </form>
  );
}
