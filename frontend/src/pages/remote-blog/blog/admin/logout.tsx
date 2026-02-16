import React, {useEffect} from 'react';
import Layout from '@theme/Layout';
import {useHistory} from '@docusaurus/router';
import {clearAdminToken} from '@site/src/components/admin/auth';

export default function AdminLogout(): React.ReactNode {
  const history = useHistory();

  useEffect(() => {
    clearAdminToken();
    history.replace('/blog/admin/login');
  }, [history]);

  return (
    <Layout title="Logout">
      <main className="container" style={{padding: '2rem 0'}}>
        Logging out…
      </main>
    </Layout>
  );
}