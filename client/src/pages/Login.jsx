import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await api('/api/auth/login', { method: 'POST', body: JSON.stringify(form) });
      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      navigate(data.role === 'admin' ? '/admin' : '/my-reports');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>
      <input name="email" type="email" placeholder="Email" onChange={change} required />
      <input name="password" type="password" placeholder="Password" onChange={change} required />
      <button>Login</button>
      <p>{message}</p>
      <Link to="/register">New here? Register</Link>
    </form>
  );
}