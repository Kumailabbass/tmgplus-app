import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
const LINKS=[{to:'/admin',icon:'📊',l:'Dashboard'},{to:'/admin/users',icon:'👥',l:'Users'},{to:'/admin/kyc',icon:'🪪',l:'KYC'},{to:'/admin/deposits',icon:'💰',l:'Deposits'},{to:'/admin/withdrawals',icon:'🏧',l:'Withdrawals'},{to:'/admin/chat',icon:'💬',l:'Chat'},{to:'/admin/loans',icon:'🏦',l:'Loans'}];
export default function AdminLayout({ children }) {
  const { logout } = useAuth(); const location = useLocation(); const navigate = useNavigate();
  return (
    <div className="admin-wrap">
      <div className="admin-sidebar">
        <div className="admin-sidebar-logo"><h2>TMGPLUS</h2><p>ADMIN PANEL</p></div>
        {LINKS.map(l=><Link key={l.to} to={l.to} className={`admin-link ${location.pathname===l.to?'active':''}`}><span>{l.icon}</span>{l.l}</Link>)}
        <div style={{ padding:'20px', borderTop:'1px solid rgba(255,255,255,0.1)', marginTop:16 }}>
          <button className="btn btn-outline" style={{ width:'100%', color:'white', borderColor:'rgba(255,255,255,0.3)' }} onClick={async()=>{ await logout(); navigate('/login'); }}>Logout</button>
        </div>
      </div>
      <div className="admin-content">{children}</div>
    </div>
  );
}
