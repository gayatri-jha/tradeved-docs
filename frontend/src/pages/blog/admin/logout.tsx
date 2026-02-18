import React, {useEffect} from 'react';
import Layout from '@theme/Layout';
import {useHistory} from '@docusaurus/router';
import {clearAdminToken} from '@site/src/components/admin/auth';
import styles from './logout.module.css';

export default function AdminLogout(): React.ReactNode {
  const history = useHistory();

  useEffect(() => {
    clearAdminToken();
    history.replace('/blog/admin/login');
  }, [history]);

  return (
    <Layout title="Logout">
      <main className={styles.page}>
        <div className={styles.card}>
          <h1 className={styles.title}>Logging out</h1>
          <p className={styles.text}>Please wait…</p>
        </div>
      </main>
    </Layout>
  );
}