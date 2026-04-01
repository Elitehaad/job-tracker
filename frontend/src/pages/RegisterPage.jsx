import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { register } from '../services/api';
import styles from './AuthPage.module.css';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  const navigate = useNavigate();

  function handle(e) { setForm((f) => ({ ...f, [e.target.name]: e.target.value })); }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { token, user } = await register(form);
      setAuth(token, user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <form onSubmit={submit} className={styles.card} data-cy="register-form">
        <h1>Job Tracker</h1>
        <p className={styles.sub}>Create your account</p>
        {error && <p className={styles.error} data-cy="auth-error">{error}</p>}
        <label>Name
          <input name="name" value={form.name} onChange={handle} required data-cy="input-name" />
        </label>
        <label>Email
          <input name="email" type="email" value={form.email} onChange={handle} required data-cy="input-email" />
        </label>
        <label>Password
          <input name="password" type="password" value={form.password} onChange={handle} required minLength={6} data-cy="input-password" />
        </label>
        <button type="submit" className="btn-primary" disabled={loading} data-cy="submit-register">
          {loading ? 'Creating account...' : 'Create account'}
        </button>
        <p className={styles.switch}>Already have an account? <Link to="/login">Sign in</Link></p>
      </form>
    </div>
  );
}
