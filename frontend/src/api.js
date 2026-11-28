import axios from 'axios';

<<<<<<< HEAD
// VITE_API_URL may be given with or without the trailing "/api" (and with or without a final slash).
const rawApi = (import.meta.env.VITE_API_URL || '/api').trim().replace(/\/+$/, '');
export const API = /\/api$/.test(rawApi) ? rawApi : `${rawApi}/api`;
=======
export const API = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
>>>>>>> origin/blog
export const RSS_URL = `${API.replace(/\/api$/, '')}/rss.xml`;
const TOKEN_KEY = 'musings_token';

export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
export const setToken = t => { try { t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY); } catch { /* storage unavailable */ } };

export const api = axios.create({ baseURL: API });
api.interceptors.request.use(config => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

<<<<<<< HEAD
// If the API address is wrong (e.g. VITE_API_URL missing), the host answers with the website's HTML page.
// Treat that as an error instead of letting the app crash on unexpected data.
api.interceptors.response.use(res => {
  if (typeof res.data === 'string' && /^\s*<(!doctype|html)/i.test(res.data)) {
    return Promise.reject(new Error('API address is wrong: got a web page instead of data. Check VITE_API_URL.'));
  }
  return res;
});

=======
>>>>>>> origin/blog
export const errMsg = (e, fallback) => e?.response?.data?.error || fallback;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function dateParts(iso) {
  const d = new Date(iso);
  return { day: d.getDate(), month: MONTHS[d.getMonth()], year: d.getFullYear() };
}
export const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };
