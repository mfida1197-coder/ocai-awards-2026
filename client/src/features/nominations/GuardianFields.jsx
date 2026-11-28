import FormField from '../../components/FormField';
import Icon from '../../components/Icon';
import styles from './NominationForm.module.css';

export default function GuardianFields({ values, errors, onChange }) {
  return (
    <fieldset className={styles.guardian}>
      <legend className={styles.guardianTitle}>
        <Icon name="shield" size={16} />
        Parent or legal guardian
      </legend>
      <p className="field-hint">
        Nominees aged 8–17 need a parent or legal guardian&apos;s details.
      </p>
      <div className={styles.twoColumns}>
        <FormField id="guardianName" label="Guardian name" required error={errors.guardianName}>
          <input
            id="guardianName"
            name="guardianName"
            className="input"
            value={values.guardianName}
            onChange={onChange}
            aria-invalid={Boolean(errors.guardianName)}
            aria-describedby="guardianName-error"
          />
        </FormField>
        <FormField
          id="guardianContact"
          label="Guardian contact number"
          required
          error={errors.guardianContact}
        >
          <input
            id="guardianContact"
            name="guardianContact"
            type="tel"
            className="input"
            value={values.guardianContact}
            onChange={onChange}
            aria-invalid={Boolean(errors.guardianContact)}
            aria-describedby="guardianContact-error"
          />
        </FormField>
      </div>
    </fieldset>
  );
}
