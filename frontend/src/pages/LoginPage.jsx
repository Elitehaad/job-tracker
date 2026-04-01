import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { login } from '../services/api';
import styles from './AuthPage.module.css';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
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
      const { token, user } = await login(form);
      setAuth(token, user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.page}>
      <form onSubmit={submit} className={styles.card} data-cy="login-form">
        <h1>Job Tracker</h1>
        <p className={styles.sub}>Sign in to your account</p>
        {error && <p className={styles.error} data-cy="auth-error">{error}</p>}
        <label>Email
          <input name="email" type="email" value={form.email} onChange={handle} required autoComplete="email" data-cy="input-email" />
        </label>
        <label>Password
          <input name="password" type="password" value={form.password} onChange={handle} required autoComplete="current-password" data-cy="input-password" />
        </label>
        <button type="submit" className="btn-primary" disabled={loading} data-cy="submit-login">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        <p className={styles.switch}>Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
