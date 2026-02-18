import React, {useState} from 'react';
import Layout from '@theme/Layout';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import styles from './login.module.css';

const TOKEN_KEY = 'tv_admin_token';

export default function AdminLogin(): React.ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const API_BASE =
    (siteConfig.customFields?.apiBaseUrl as string) ?? 'http://localhost:8000';

  const history = useHistory();

  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/api/Admin/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({Email, Password}),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data?.message ?? `Login failed (${res.status})`);

      const token = data?.token;
      if (!token) throw new Error('Token not returned by backend.');

      if (ExecutionEnvironment.canUseDOM) {
        localStorage.setItem(TOKEN_KEY, token);
      }

      history.push('/blog/admin/new');
    } catch (err: any) {
      setError(err?.message ?? 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout title="Admin Login">
      <main className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Admin Login</h1>
          <p className={styles.subtitle}>
            Sign in to create and publish new blog posts.
          </p>

          <form onSubmit={onSubmit} className={styles.form}>
            <label className={styles.label}>
              Email
              <input
                className={styles.input}
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="abc@tradeved.com"
                autoComplete="username"
              />
            </label>

            <label className={styles.label}>
              Password
              <input
                className={styles.input}
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                type="password"
                autoComplete="current-password"
              />
            </label>

            <button
              className={`button button--primary ${styles.button}`}
              disabled={loading}
              type="submit">
              {loading ? 'Logging in…' : 'Login'}
            </button>

            {error ? <div className={styles.error}>{error}</div> : null}

            <div className={styles.hintRow}>
              <span>Need access? Contact an admin.</span>
              <a href="/blog">Back to Blog</a>
            </div>
          </form>
        </div>
      </main>
    </Layout>
  );
}