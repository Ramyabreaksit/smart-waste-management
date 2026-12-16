import { useState, useEffect } from 'react';
import { api } from '../api';
import ReportForm from './ReportForm';

export default function MyReports() {
  const [reports, setReports] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = () => api('/api/reports').then(setReports).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const update = async (form) => {
    await api(`/api/reports/${editing}`, { method: 'PUT', body: JSON.stringify(form) });
    setEditing(null);
    load();
  };

  const remove = async (id) => {
    try {
      await api(`/api/reports/${id}`, { method: 'DELETE' });
    } catch (e) {
      setError(e.message);
    }
    load();
  };

  return (
    <div>
      <h2>My Reports</h2>
      <p>{error}</p>
      {reports.map((r) => (
        <div className="card" key={r._id}>
          {editing === r._id ? (
            <ReportForm initial={r} onSave={update} buttonText="Save" />
          ) : (
            <>
              <h3>{r.area} ({r.status})</h3>
              <p>{r.landmark} | {r.wasteType}</p>
              <p>{r.description}</p>
              {r.status === 'Reported' && (
                <>
                  <button onClick={() => setEditing(r._id)}>Edit</button>
                  <button onClick={() => remove(r._id)}>Delete</button>
                </>
              )}
            </>
          )}
        </div>
      ))}
    </div>
  );
}