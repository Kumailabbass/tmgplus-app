import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useState, useEffect } from "react";
import api from "../api";

export default function Navbar({ onChatOpen }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [referralCode, setReferralCode] = useState("");

  useEffect(() => {
    if (user) {
      fetchReferralCode();
    }
  }, [user]);

  const fetchReferralCode = async () => {
    try {
      const r = await api.get("/chat/referral-code");
      if (r.data.referral_code) {
        setReferralCode(r.data.referral_code);
      }
    } catch (error) {
      console.error("Error fetching referral code:", error);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const copyReferralCode = () => {
    if (referralCode) {
      navigator.clipboard.writeText(referralCode);
      alert("Referral code copied!");
    }
  };

  return (
    <nav className="navbar">
      <input className="navbar-search" placeholder="🔍 Ctrl K" />
      <div className="navbar-links">
        {[
          { to: "/", label: "Home", icon: "🏠" },
          { to: "/market", label: "Market", icon: "📈" },
          { to: "/holding", label: "Holding", icon: "📋" },
          { to: "/portfolio", label: "Portfolio", icon: "📊" },
          { to: "#me", label: "Me", icon: "👤", onClick: () => {} },
        ].map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`navbar-link ${
              location.pathname === l.to ? "active" : ""
            }`}
          >
            <span>{l.icon}</span> {l.label}
          </Link>
        ))}
      </div>
      <div className="navbar-right">
        {referralCode && (
          <button
            className="navbar-icon-btn"
            onClick={copyReferralCode}
            title={`Referral Code: ${referralCode}`}
            style={{ background: "#fef3c7", color: "#92400e" }}
          >
            🎁 {referralCode}
          </button>
        )}
        <button
          className="navbar-icon-btn"
          onClick={() => onChatOpen && onChatOpen()}
        >
          ✉️
        </button>
        <button
          className="navbar-icon-btn"
          onClick={handleLogout}
          title="Logout"
        >
          ⚙️
        </button>
      </div>
    </nav>
  );
}
