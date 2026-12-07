const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';
export function getToken(){ return localStorage.getItem('polyglot_token'); }
export async function api(path, options={}) {
  const headers = {'Content-Type':'application/json', ...(options.headers||{})};
  if(getToken()) headers.Authorization = `Bearer ${getToken()}`;
  let response;
  try { response = await fetch(`${BASE}${path}`, {...options, headers}); }
  catch { throw new Error('Cannot reach the API. Check that the Flask backend is running.'); }
  const data = await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(data.error || 'Request failed');
  return data;
}
