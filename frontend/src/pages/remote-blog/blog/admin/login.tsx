import React, {useState} from 'react';
import Layout from '@theme/Layout';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {setAdminToken} from '@site/src/components/admin/auth';

type LoginResponse = {
  success?: boolean;
  message?: string;
  token?: string;
  Token?: string;
  data?: {token?: string};
};

export default function AdminLogin(): React.ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const API_BASE = (siteConfig.customFields?.apiBaseUrl as string) ?? 'http://localhost:8000';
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

      const data = (await res.json().catch(() => ({}))) as LoginResponse;

      if (!res.ok) {
        throw new Error(data?.message ?? `Login failed (${res.status})`);
      }

      const token = data.token ?? data.Token ?? data.data?.token;
      if (!token) throw new Error('Token not returned by backend. Check /api/Admin/login response.');

      setAdminToken(token);
      history.push('/blog/admin/new');
    } catch (err: any) {
      setError(err?.message ?? 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout title="Admin Login">
      <main style={{padding: '2rem 0'}}>
        <div className="container" style={{maxWidth: 520}}>
          <h1>Admin Login</h1>

          <form onSubmit={onSubmit} style={{display: 'grid', gap: 12}}>
            <input
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              autoComplete="username"
              style={inputStyle}
            />
            <input
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type="password"
              autoComplete="current-password"
              style={inputStyle}
            />

            <button className="button button--primary" disabled={loading} type="submit">
              {loading ? 'Logging in…' : 'Login'}
            </button>

            {error ? <div style={{color: 'var(--ifm-color-danger)'}}>{error}</div> : null}
          </form>
        </div>
      </main>
    </Layout>
  );
}

const inputStyle: React.CSSProperties = {
  padding: '12px 12px',
  borderRadius: 10,
  border: '1px solid var(--ifm-toc-border-color)',
  background: 'var(--ifm-background-surface-color)',
  color: 'var(--ifm-font-color-base)',
};