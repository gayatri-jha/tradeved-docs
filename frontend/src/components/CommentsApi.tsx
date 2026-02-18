import React, {useEffect, useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import styles from './CommentsApi.module.css';

type Props = {blogId: string};

type Comment = {
  _id: string;
  UserName: string;
  Message: string;
  createdAt: string;
};

export default function CommentsApi({blogId}: Props) {
  const {siteConfig} = useDocusaurusContext();
  const API_BASE =
    (siteConfig.customFields?.apiBaseUrl as string) ?? 'http://localhost:8000';

  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [UserName, setUserName] = useState('');
  const [Message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `${API_BASE}/api/blogs/${encodeURIComponent(blogId)}/comment`,
      );
      if (!res.ok) throw new Error(`Failed to load comments (${res.status})`);

      const data = await res.json();
      const list = (data.Comments ?? data.comments ?? data) as Comment[];
      setComments(Array.isArray(list) ? list : []);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to load comments');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!ExecutionEnvironment.canUseDOM) return;
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blogId]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!UserName.trim() || !Message.trim()) return;

    try {
      setSubmitting(true);
      setError(null);

      const res = await fetch(
        `${API_BASE}/api/blogs/${encodeURIComponent(blogId)}/comment`,
        {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            UserName: UserName.trim(),
            Message: Message.trim(),
          }),
        },
      );

      if (!res.ok) throw new Error(`Failed to submit comment (${res.status})`);

      setUserName('');
      setMessage('');
      await load();
    } catch (e: any) {
      setError(e?.message ?? 'Failed to submit comment');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.wrap}>
      <h2 className={styles.title}>Comments</h2>

      <form onSubmit={submit} className={styles.form}>
        <input
          value={UserName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Your name"
          className={styles.input}
        />

        <textarea
          value={Message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write a comment…"
          rows={4}
          className={styles.textarea}
        />

        <button
          type="submit"
          disabled={submitting}
          className={`button button--primary ${styles.button}`}>
          {submitting ? 'Posting…' : 'Post comment'}
        </button>
      </form>

      {error ? <div className={styles.alertError}>{error}</div> : null}

      {loading ? (
        <div className={styles.muted}>Loading comments…</div>
      ) : comments.length === 0 ? (
        <div className={styles.muted}>No comments yet. Be the first!</div>
      ) : (
        <div className={styles.list}>
          {comments.map((c) => (
            <div key={c._id} className={styles.item}>
              <div className={styles.itemHeader}>
                <div className={styles.name}>{c.UserName}</div>
                <div className={styles.date}>
                  {new Date(c.createdAt).toLocaleString()}
                </div>
              </div>

              <div className={styles.message}>{c.Message}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}