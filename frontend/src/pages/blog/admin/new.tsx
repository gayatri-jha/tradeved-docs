import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import BrowserOnly from '@docusaurus/BrowserOnly';
import styles from './new.module.css';

//this is good

const TOKEN_KEY = 'tv_admin_token';

export default function AdminNewBlog(): React.ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const API_BASE =
    (siteConfig.customFields?.apiBaseUrl as string) ?? 'http://localhost:8000';

  const history = useHistory();

  const [token, setToken] = useState<string | null>(null);

  const [Title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [Category, setCategory] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [Description, setDescription] = useState('');
  const [Image, setImage] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!ExecutionEnvironment.canUseDOM) return;

    const t = localStorage.getItem(TOKEN_KEY);
    setToken(t);

    if (!t) history.replace('/blog/admin/login');
  }, [history]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    if (!token) {
      history.replace('/blog/admin/login');
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();
      fd.append('Title', Title);
      fd.append('subTitle', subTitle);
      // IMPORTANT: this is now Markdown text
      fd.append('Description', Description);
      fd.append('Category', Category);

      tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => fd.append('Tags', t));

      if (Image) fd.append('Image', Image);

      fd.append('token', token);

      const res = await fetch(`${API_BASE}/api/blogs/create-blog`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: fd,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message ?? `Failed (${res.status})`);

      setSuccessMsg('Blog created successfully!');
      setTitle('');
      setSubTitle('');
      setCategory('');
      setTagsInput('');
      setDescription('');
      setImage(null);

      setTimeout(() => history.push('/blog'), 600);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to create blog');
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    if (!ExecutionEnvironment.canUseDOM) return;
    localStorage.removeItem(TOKEN_KEY);
    history.push('/blog/admin/login');
  }

  return (
    <Layout title="Create Blog">
      <main className={styles.page}>
        <div className={styles.card}>
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Create Blog</h1>
              <div className={styles.meta}>Token present? {token ? 'Yes' : 'No'}</div>
            </div>

            <button
              className={`button button--secondary button--sm ${styles.secondaryBtn}`}
              type="button"
              onClick={logout}>
              Logout
            </button>
          </div>

          <form onSubmit={onSubmit} className={styles.form}>
            <div className={styles.grid2}>
              <label className={styles.label}>
                Title
                <input
                  className={styles.input}
                  value={Title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Blog title"
                />
              </label>

              <label className={styles.label}>
                Subtitle
                <input
                  className={styles.input}
                  value={subTitle}
                  onChange={(e) => setSubTitle(e.target.value)}
                  placeholder="Short subtitle"
                />
              </label>
            </div>

            <div className={styles.grid2}>
              <label className={styles.label}>
                Category
                <input
                  className={styles.input}
                  value={Category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Finance & Investing"
                />
              </label>

              <label className={styles.label}>
                Tags (comma separated)
                <input
                  className={styles.input}
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Trading, Stock Market, Risk"
                />
              </label>
            </div>

            {/* ✅ Markdown editor */}
            <label className={styles.label}>
              Content / Description (Markdown)
              <div style={{marginTop: 8}}>
                <BrowserOnly fallback={<div>Loading editor…</div>}>
                  {() => {
                    // Load editor only in browser (prevents SSR issues)
                    const MDEditor = require('@uiw/react-md-editor').default;

                    return (
                      <div data-color-mode="light">
                        <MDEditor
                          value={Description}
                          onChange={(v: string) => setDescription(v ?? '')}
                          height={420}
                        />
                      </div>
                    );
                  }}
                </BrowserOnly>
              </div>
            </label>

            <div className={styles.fileRow}>
              <div style={{fontWeight: 800}}>
                Image {Image ? `: ${Image.name}` : ''}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] ?? null)}
              />
            </div>

            <div className={styles.actions}>
              <button
                className={`button button--primary ${styles.primaryBtn}`}
                disabled={loading}
                type="submit">
                {loading ? 'Publishing…' : 'Publish'}
              </button>
            </div>

            {error ? (
              <div className={styles.alertError} style={{color: 'var(--ifm-color-danger)'}}>
                {error}
              </div>
            ) : null}

            {successMsg ? (
              <div className={styles.alertSuccess} style={{color: 'var(--ifm-color-success)'}}>
                {successMsg}
              </div>
            ) : null}
          </form>
        </div>
      </main>
    </Layout>
  );
}