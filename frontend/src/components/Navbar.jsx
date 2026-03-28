import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Navbar({ onChatOpen }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const handleLogout = async () => { await logout(); navigate('/login'); };
  const links = [
    { to: '/', icon: '🏠', label: 'Home' },
    { to: '/market', icon: '📈', label: 'Market' },
    { to: '/holding', icon: '📋', label: 'Holding' },
    { to: '/portfolio', icon: '📊', label: 'Portfolio' },
    { to: '/deposit', icon: '', label: 'Me', isMe: true },
  ];

  return (
    <nav className="navbar">
      <input className="navbar-search" placeholder="🔍 Ctrl K" />
      <div className="navbar-links">
        {[
          { to: '/', label: 'Home', icon: '🏠' },
          { to: '/market', label: 'Market', icon: '📈' },
          { to: '/holding', label: 'Holding', icon: '📋' },
          { to: '/portfolio', label: 'Portfolio', icon: '📊' },
          { to: '#me', label: 'Me', icon: '👤', onClick: () => {} },
        ].map(l => (
          <Link key={l.to} to={l.to} className={`navbar-link ${location.pathname === l.to ? 'active' : ''}`}>
            <span>{l.icon}</span> {l.label}
          </Link>
        ))}
      </div>
      <div className="navbar-right">
        <button className="navbar-icon-btn" onClick={() => onChatOpen && onChatOpen()}>✉️</button>
        <button className="navbar-icon-btn" onClick={handleLogout} title="Logout">⚙️</button>
      </div>
    </nav>
  );
}
