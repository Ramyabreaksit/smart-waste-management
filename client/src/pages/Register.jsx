import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api('/api/auth/register', { method: 'POST', body: JSON.stringify(form) });
      navigate('/login');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Register</h2>
      <input name="name" placeholder="Name" onChange={change} required />
      <input name="email" type="email" placeholder="Email" onChange={change} required />
      <input name="password" type="password" placeholder="Password" onChange={change} minLength={6} required />
      <button>Register</button>
      <p>{error}</p>
      <Link to="/login">Already have an account? Login</Link>
    </form>
  );
}