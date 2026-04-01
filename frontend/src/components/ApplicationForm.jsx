import { useState } from 'react';
import styles from './ApplicationForm.module.css';

const STATUSES = ['APPLIED', 'PHONE_SCREEN', 'INTERVIEW', 'OFFER', 'REJECTED', 'WITHDRAWN'];

export default function ApplicationForm({ initial = {}, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    company: initial.company || '',
    role: initial.role || '',
    status: initial.status || 'APPLIED',
    jobUrl: initial.jobUrl || '',
    location: initial.location || '',
    salary: initial.salary || '',
    notes: initial.notes || '',
  });

  function handle(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function submit(e) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={submit} className={styles.form} data-cy="application-form">
      <div className={styles.row}>
        <label>Company *
          <input name="company" value={form.company} onChange={handle} required data-cy="input-company" />
        </label>
        <label>Role *
          <input name="role" value={form.role} onChange={handle} required data-cy="input-role" />
        </label>
      </div>
      <div className={styles.row}>
        <label>Status
          <select name="status" value={form.status} onChange={handle} data-cy="select-status">
            {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
          </select>
        </label>
        <label>Location
          <input name="location" value={form.location} onChange={handle} data-cy="input-location" />
        </label>
      </div>
      <div className={styles.row}>
        <label>Job URL
          <input name="jobUrl" value={form.jobUrl} onChange={handle} type="url" data-cy="input-jobUrl" />
        </label>
        <label>Salary
          <input name="salary" value={form.salary} onChange={handle} data-cy="input-salary" />
        </label>
      </div>
      <label>Notes
        <textarea name="notes" value={form.notes} onChange={handle} rows={3} data-cy="input-notes" />
      </label>
      <div className={styles.actions}>
        <button type="button" className="btn-ghost" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={loading} data-cy="submit-application">
          {loading ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  );
}
