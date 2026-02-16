import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import {useHistory} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {getAdminToken} from '@site/src/components/admin/auth';

export default function AdminNewBlog(): React.ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const API_BASE = (siteConfig.customFields?.apiBaseUrl as string) ?? 'http://localhost:8000';
  const history = useHistory();

  const [token, setToken] = useState<string | null>(null);

  const [Title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [Description, setDescription] = useState('');
  const [Category, setCategory] = useState('');
  const [tagsInput, setTagsInput] = useState(''); // comma separated
  const [Image, setImage] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const t = getAdminToken();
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
      fd.append('Description', Description);
      fd.append('Category', Category);

      // backend expects multiple Tags keys
      tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((t) => fd.append('Tags', t));

      if (Image) fd.append('Image', Image);

      // your backend expects token in formdata
      fd.append('token', token);

      const res = await fetch(`${API_BASE}/api/blogs/create-blog`, {
        method: 'POST',
        body: fd,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message ?? `Failed to create blog (${res.status})`);

      setSuccessMsg('Blog created successfully!');

      // Clear form
      setTitle('');
      setSubTitle('');
      setDescription('');
      setCategory('');
      setTagsInput('');
      setImage(null);

      // Go back to blog list
      // If your /blog fetches runtime, the new post appears immediately.
      // If your /blog is build-time generated via plugin, it won’t appear until rebuild.
      setTimeout(() => history.push('/blog'), 600);
    } catch (err: any) {
      setError(err?.message ?? 'Failed to create blog');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout title="Create Blog">
      <main style={{padding: '2rem 0'}}>
        <div className="container" style={{maxWidth: 760}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12}}>
            <h1 style={{marginBottom: 0}}>Create Blog</h1>
            <a className="button button--secondary button--sm" href="/blog/admin/logout">
              Logout
            </a>
          </div>

          <form onSubmit={onSubmit} style={{display: 'grid', gap: 12, marginTop: 16}}>
            <input value={Title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" style={inputStyle} />
            <input value={subTitle} onChange={(e) => setSubTitle(e.target.value)} placeholder="Subtitle" style={inputStyle} />
            <input value={Category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" style={inputStyle} />
            <input value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="Tags (comma separated)" style={inputStyle} />

            <textarea
              value={Description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description / Content"
              rows={10}
              style={textareaStyle}
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] ?? null)}
            />

            <button className="button button--primary" disabled={loading} type="submit">
              {loading ? 'Publishing…' : 'Publish'}
            </button>

            {error ? <div style={{color: 'var(--ifm-color-danger)'}}>{error}</div> : null}
            {successMsg ? <div style={{color: 'var(--ifm-color-success)'}}>{successMsg}</div> : null}
          </form>

          <div style={{marginTop: 14, opacity: 0.75, fontSize: 13}}>
            Note: Security must be enforced by backend token validation.
          </div>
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

const textareaStyle: React.CSSProperties = {
  padding: '12px 12px',
  borderRadius: 10,
  border: '1px solid var(--ifm-toc-border-color)',
  background: 'var(--ifm-background-surface-color)',
  color: 'var(--ifm-font-color-base)',
  resize: 'vertical',
};