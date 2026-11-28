import { useState } from 'react';
import Alert from '../../components/Alert';
import FormField from '../../components/FormField';
import styles from './ReviewForm.module.css';

const MAX_REMARKS_LENGTH = 500;

export default function ReviewForm({ nomination, isSaving, error, onReview }) {
  const [remarks, setRemarks] = useState(nomination.adminRemarks || '');

  return (
    <section className={styles.review}>
      <h3 className={styles.title}>Your decision</h3>
      {error && <Alert>{error}</Alert>}
      <FormField
        id="adminRemarks"
        label="Remarks for the nominator"
        hint={`Optional. Shown to the nominator exactly as written. ${remarks.length} / ${MAX_REMARKS_LENGTH}`}
      >
        <textarea
          id="adminRemarks"
          className="textarea"
          maxLength={MAX_REMARKS_LENGTH}
          value={remarks}
          onChange={(event) => setRemarks(event.target.value)}
        />
      </FormField>
      <div className={styles.actions}>
        <button
          type="button"
          className="button button-success"
          disabled={isSaving}
          onClick={() => onReview({ status: 'Accepted', adminRemarks: remarks.trim() })}
        >
          Accept
        </button>
        <button
          type="button"
          className="button button-danger"
          disabled={isSaving}
          onClick={() => onReview({ status: 'Rejected', adminRemarks: remarks.trim() })}
        >
          Reject
        </button>
      </div>
    </section>
  );
}
