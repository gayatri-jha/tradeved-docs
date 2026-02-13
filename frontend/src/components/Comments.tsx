import React, {useEffect, useMemo, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

type Comment = {
  id: string;
  postId: string;
  name: string;
  message: string;
  createdAt: string;
};

export default function Comments() {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation(); // e.g. /blog/welcome
  const postId = useMemo(() => pathname, [pathname]);

  const API_BASE =
    (siteConfig.customFields?.commentsApiBaseUrl as string | undefined) ??
    'http://localhost:4000';

  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `${API_BASE}/api/comments?postId=${encodeURIComponent(postId)}`,
      );
      if (!res.ok) throw new Error(`Failed to load comments (${res.status})`);

      const data = (await res.json()) as {comments: Comment[]};
      setComments(data.comments);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load comments');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    // Only run in browser
    if (!ExecutionEnvironment.canUseDOM) return;
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    try {
      setSubmitting(true);
      setError(null);

      const res = await fetch(`${API_BASE}/api/comments`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          postId,
          name: name.trim(),
          message: message.trim(),
        }),
      });

      if (!res.ok) throw new Error(`Failed to submit comment (${res.status})`);

      setName('');
      setMessage('');
      await load();
    } catch (e: any) {
      setError(e?.message ?? 'Failed to submit comment');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section style={{marginTop: '2.5rem'}}>
      <h2 style={{marginBottom: '0.75rem'}}>Comments</h2>

      <form onSubmit={submit} style={{display: 'grid', gap: 10, marginBottom: 18}}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            border: '1px solid var(--ifm-toc-border-color)',
            background: 'var(--ifm-background-surface-color)',
            color: 'var(--ifm-font-color-base)',
          }}
        />
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a comment…"
          rows={4}
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            border: '1px solid var(--ifm-toc-border-color)',
            background: 'var(--ifm-background-surface-color)',
            color: 'var(--ifm-font-color-base)',
          }}
        />
        <button
          type="submit"
          disabled={submitting || !name.trim() || !message.trim()}
          className="button button--primary">
          {submitting ? 'Posting…' : 'Post comment'}
        </button>
      </form>

      {error ? (
        <div style={{marginBottom: 12, color: 'var(--ifm-color-danger)'}}>
          {error}
        </div>
      ) : null}

      {loading ? (
        <div style={{opacity: 0.8}}>Loading comments…</div>
      ) : comments.length === 0 ? (
        <div style={{opacity: 0.8}}>No comments yet. Be the first!</div>
      ) : (
        <div style={{display: 'grid', gap: 12}}>
          {comments.map((c) => (
            <div
              key={c.id}
              style={{
                border: '1px solid var(--ifm-toc-border-color)',
                background: 'var(--ifm-background-surface-color)',
                borderRadius: 12,
                padding: 12,
              }}>
              <div style={{display: 'flex', justifyContent: 'space-between', gap: 12}}>
                <strong>{c.name}</strong>
                <span style={{opacity: 0.7, fontSize: 13}}>
                  {new Date(c.createdAt).toLocaleString()}
                </span>
              </div>
              <div style={{marginTop: 6, whiteSpace: 'pre-wrap'}}>{c.message}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}