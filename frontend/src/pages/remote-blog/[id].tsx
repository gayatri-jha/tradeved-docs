import React from 'react';
import Layout from '@theme/Layout';
import CommentsApi from '@site/src/components/CommentsApi';
import styles from './RemoteBlogPost.module.css';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import clsx from 'clsx';

type Blog = {
  _id: string;
  Title: string;
  subTitle?: string;
  Description?: string;
  createdAt?: string;
  Tags?: string[] | string;
  Category?: string;
};

type Props = { blog: Blog };

function toTagArray(tags: Blog['Tags']): string[] {
  if (!tags) return [];
  const arr = Array.isArray(tags) ? tags : [tags];
  return arr
    .flatMap((t) => String(t).split(',').map((x) => x.trim()))
    .filter(Boolean);
}

export default function RemoteBlogPost({blog}: Props): React.ReactNode {
  const createdAtText = blog.createdAt
    ? new Date(blog.createdAt).toLocaleString()
    : '';

  const tags = toTagArray(blog.Tags);

  return (
    <Layout title={blog?.Title ?? 'Blog'}>
      <main className={styles.page}>
        <article className={styles.container}>
          <header className={styles.header}>
            <h1 className={styles.title}>{blog.Title}</h1>

            {blog.subTitle ? <p className={styles.subtitle}>{blog.subTitle}</p> : null}

            <div className={styles.metaRow}>
              <div className={styles.metaLeft}>
                {blog.Category ? <span className={styles.category}>{blog.Category}</span> : null}
                {createdAtText ? (
                  <time className={styles.date} dateTime={blog.createdAt}>
                    {createdAtText}
                  </time>
                ) : null}
              </div>

              {tags.length ? (
                <div className={styles.tags} aria-label="Blog tags">
                  {tags.map((tag) => (
                    <span key={`${blog._id}-${tag}`} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </header>

          {/* ✅ Render Markdown with Docusaurus markdown styling */}
          <section className={clsx('markdown', styles.content)}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {blog.Description ?? ''}
            </ReactMarkdown>
          </section>

          <section className={styles.comments}>
            <CommentsApi blogId={blog._id} />
          </section>
        </article>
      </main>
    </Layout>
  );
}