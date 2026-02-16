import React from 'react';
import Layout from '@theme/Layout';
import CommentsApi from '@site/src/components/CommentsApi.tsx';

type Blog = {
  _id: string;
  Title: string;
  subTitle?: string;
  Description?: string;
  createdAt?: string;
};

type Props = {
  blog: Blog;
};

export default function RemoteBlogPost({blog}: Props): React.ReactNode {
  return (
    <Layout title={blog?.Title ?? 'Blog'}>
      <main style={{padding: '2rem 0'}}>
        <div className="container" style={{maxWidth: 860}}>
          <h1 style={{marginBottom: 8}}>{blog.Title}</h1>
          {blog.subTitle ? (
            <p style={{marginTop: 0, opacity: 0.75}}>{blog.subTitle}</p>
          ) : null}

          <div style={{opacity: 0.65, marginBottom: 18}}>
            {blog.createdAt ? new Date(blog.createdAt).toLocaleString() : null}
          </div>

          <div style={{whiteSpace: 'pre-wrap', lineHeight: 1.7}}>
            {blog.Description ?? ''}
          </div>

          <CommentsApi blogId={blog._id} />
        </div>
      </main>
    </Layout>
  );
}