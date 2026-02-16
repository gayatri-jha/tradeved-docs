import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

const TOKEN_KEY = 'tv_admin_token';

export function getAdminToken(): string | null {
  if (!ExecutionEnvironment.canUseDOM) return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string) {
  if (!ExecutionEnvironment.canUseDOM) return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken() {
  if (!ExecutionEnvironment.canUseDOM) return;
  localStorage.removeItem(TOKEN_KEY);
}