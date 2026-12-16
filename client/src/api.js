export async function api(path, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(import.meta.env.VITE_API_URL + path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    }
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}