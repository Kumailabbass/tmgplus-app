import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Market from './pages/Market';
import Holding from './pages/Holding';
import Portfolio from './pages/Portfolio';
import Deposit from './pages/Deposit';
import KYC from './pages/KYC';
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminKYC from './pages/admin/KYC';
import AdminDeposits from './pages/admin/Deposits';
import AdminWithdrawals from './pages/admin/Withdrawals';
import AdminChat from './pages/admin/Chat';
import AdminLoans from './pages/admin/Loans';

function Guard({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" />;
  if (!adminOnly && user.role === 'admin') return <Navigate to="/admin" />;
  if (!adminOnly && user.kycStatus !== 'approved' && user.role !== 'admin') return <Navigate to="/kyc" />;
  return children;
}
function KYCGuard({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading"><div className="spinner"></div></div>;
  if (!user) return <Navigate to="/login" />;
  if (user.role === 'admin') return <Navigate to="/admin" />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/kyc" element={<KYCGuard><KYC /></KYCGuard>} />
          <Route path="/" element={<Guard><Dashboard /></Guard>} />
          <Route path="/market" element={<Guard><Market /></Guard>} />
          <Route path="/holding" element={<Guard><Holding /></Guard>} />
          <Route path="/portfolio" element={<Guard><Portfolio /></Guard>} />
          <Route path="/deposit" element={<Guard><Deposit /></Guard>} />
          <Route path="/admin" element={<Guard adminOnly><AdminDashboard /></Guard>} />
          <Route path="/admin/users" element={<Guard adminOnly><AdminUsers /></Guard>} />
          <Route path="/admin/kyc" element={<Guard adminOnly><AdminKYC /></Guard>} />
          <Route path="/admin/deposits" element={<Guard adminOnly><AdminDeposits /></Guard>} />
          <Route path="/admin/withdrawals" element={<Guard adminOnly><AdminWithdrawals /></Guard>} />
          <Route path="/admin/chat" element={<Guard adminOnly><AdminChat /></Guard>} />
          <Route path="/admin/loans" element={<Guard adminOnly><AdminLoans /></Guard>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
