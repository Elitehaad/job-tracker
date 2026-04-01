import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getApplications, createApplication, updateApplication, deleteApplication } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import ApplicationForm from '../components/ApplicationForm';
import styles from './ApplicationsPage.module.css';

export default function ApplicationsPage() {
  const qc = useQueryClient();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [modal, setModal] = useState(null); // null | 'create' | { ...app }

  const { data: applications = [], isLoading } = useQuery({
    queryKey: ['applications', { search, status: statusFilter }],
    queryFn: () => getApplications({ search: search || undefined, status: statusFilter || undefined }),
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ['applications'] }) && qc.invalidateQueries({ queryKey: ['stats'] });

  const createMutation = useMutation({
    mutationFn: createApplication,
    onSuccess: () => { invalidate(); setModal(null); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateApplication(id, data),
    onSuccess: () => { invalidate(); setModal(null); },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApplication,
    onSuccess: invalidate,
  });

  function handleSubmit(form) {
    if (modal === 'create') {
      createMutation.mutate(form);
    } else {
      updateMutation.mutate({ id: modal.id, data: form });
    }
  }

  return (
    <div data-cy="applications-page">
      <div className={styles.header}>
        <h2>Applications</h2>
        <button className="btn-primary" onClick={() => setModal('create')} data-cy="btn-add-application">
          + Add Application
        </button>
      </div>

      <div className={styles.filters}>
        <input
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-cy="search-input"
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} data-cy="filter-status">
          <option value="">All statuses</option>
          {['APPLIED','PHONE_SCREEN','INTERVIEW','OFFER','REJECTED','WITHDRAWN'].map((s) => (
            <option key={s} value={s}>{s.replace('_', ' ')}</option>
          ))}
        </select>
      </div>

      {isLoading && <p className={styles.empty}>Loading...</p>}

      <div className={styles.list}>
        {applications.map((app) => (
          <div key={app.id} className={styles.card} data-cy="application-card">
            <div className={styles.cardMain}>
              <p className={styles.company} data-cy="app-company">{app.company}</p>
              <p className={styles.role} data-cy="app-role">{app.role}</p>
              {app.location && <p className={styles.meta}>{app.location}</p>}
            </div>
            <div className={styles.cardRight}>
              <StatusBadge status={app.status} />
              <div className={styles.actions}>
                <button className="btn-ghost" onClick={() => setModal(app)} data-cy="btn-edit">Edit</button>
                <button
                  className="btn-danger"
                  onClick={() => { if (confirm('Delete this application?')) deleteMutation.mutate(app.id); }}
                  data-cy="btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {!isLoading && applications.length === 0 && (
          <p className={styles.empty}>No applications found.</p>
        )}
      </div>

      {modal && (
        <div className={styles.overlay} data-cy="modal">
          <div className={styles.modalBox}>
            <h3>{modal === 'create' ? 'Add Application' : 'Edit Application'}</h3>
            <ApplicationForm
              initial={modal === 'create' ? {} : modal}
              onSubmit={handleSubmit}
              onCancel={() => setModal(null)}
              loading={createMutation.isPending || updateMutation.isPending}
            />
          </div>
        </div>
      )}
    </div>
  );
}
