import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import MyReports from './pages/MyReports';
import ReportForm from './pages/ReportForm';
import { api } from './api';

function Protected({ role, children }) {
  const ok = localStorage.getItem('token') && localStorage.getItem('role') === role;
  return ok ? <><Nav />{children}</> : <Navigate to="/login" />;
}

function Nav() {
  const navigate = useNavigate();
  const logout = () => { localStorage.clear(); navigate('/login'); };
  return (
    <nav>
      {localStorage.getItem('role') === 'user' && (
        <><Link to="/report">Report Garbage</Link> <Link to="/my-reports">My Reports</Link> </>
      )}
      <button onClick={logout}>Logout</button>
    </nav>
  );
}

function ReportPage() {
  const navigate = useNavigate();
  const create = async (form) => {
    await api('/api/reports', { method: 'POST', body: JSON.stringify(form) });
    navigate('/my-reports');
  };
  return <><h2>Report Garbage</h2><ReportForm onSave={create} buttonText="Submit Report" /></>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/report" element={<Protected role="user"><ReportPage /></Protected>} />
        <Route path="/my-reports" element={<Protected role="user"><MyReports /></Protected>} />
        <Route path="/admin" element={<Protected role="admin"><h2>Admin Dashboard coming soon</h2></Protected>} />
        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}