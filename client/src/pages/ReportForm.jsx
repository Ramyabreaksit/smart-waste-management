import { useState } from 'react';

const empty = { area: '', landmark: '', description: '', wasteType: 'Household' };

export default function ReportForm({ initial = empty, onSave, buttonText }) {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState('');
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <input name="area" placeholder="Area" value={form.area} onChange={change} required />
      <input name="landmark" placeholder="Landmark" value={form.landmark} onChange={change} required />
      <textarea name="description" placeholder="Description (10+ characters)" value={form.description} onChange={change} minLength={10} required />
      <select name="wasteType" value={form.wasteType} onChange={change}>
        <option>Household</option>
        <option>Plastic</option>
        <option>Construction</option>
        <option>Other</option>
      </select>
      <button>{buttonText}</button>
      <p>{error}</p>
    </form>
  );
}