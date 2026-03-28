import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import ChatWidget from '../components/ChatWidget';

export default function Portfolio() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [fundTab, setFundTab] = useState('7D');
  const bal = parseFloat(user?.balance||0);
  const borrowed = parseFloat(user?.borrowedFunds||0);

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%)' }}>
      <Navbar onChatOpen={()=>setChatOpen(true)} />
      <div style={{ padding:20, display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
        {/* Left: Assets */}
        <div>
          <div className="wcard" style={{ marginBottom:16 }}>
            <div className="section-header">
              <div className="section-title"><span style={{ color:'#2563eb' }}>💼</span> Assets <span style={{ fontSize:16 }}>👁️</span></div>
              <div style={{ display:'flex', gap:6 }}>
                <button style={{ fontSize:16, background:'none', border:'none', cursor:'pointer' }}>ℹ️</button>
                <button style={{ fontSize:16, background:'none', border:'none', cursor:'pointer' }}>🔄</button>
              </div>
            </div>
            <div className="flag-toggle" style={{ marginBottom:8 }}>
              <button className="flag-btn active">🇮🇳 IN</button>
              <button className="flag-btn inactive">🇺🇸 US</button>
            </div>
            <div style={{ textAlign:'right', fontSize:12, color:'#9ca3af', marginBottom:12 }}>INR</div>
            <div className="assets-grid">
              <div className="asset-item"><div className="asset-label">Available Balance</div><div className="asset-value">₹{bal.toLocaleString('en-IN',{minimumFractionDigits:2})}</div><div className="asset-type">Cash</div></div>
              <div className="asset-item"><div className="asset-label">Current Investments</div><div className="asset-value">₹0.00</div><div className="asset-type" style={{ color:'#2563eb' }}>Invested</div></div>
              <div className="asset-item"><div className="asset-label">Promotional Credits</div><div className="asset-value">₹0.00</div><div className="asset-type" style={{ color:'#22c55e' }}>Bonus</div></div>
              <div className="asset-item"><div className="asset-label">Pending Funds</div><div className="asset-value">₹0.00</div><div className="asset-type" style={{ color:'#9ca3af' }}>Frozen</div></div>
              <div className="asset-item"><div className="asset-label">Borrowed Funds</div><div className="asset-value">₹{borrowed.toLocaleString('en-IN',{minimumFractionDigits:2})}</div><div className="asset-type" style={{ color:'#f97316' }}>Loan</div></div>
              <div className="asset-item"><div className="asset-label">Pending Settlement</div><div className="asset-value">₹0.00</div><div className="asset-type" style={{ color:'#f59e0b' }}>Outstanding</div></div>
            </div>
            <div style={{ display:'flex', gap:10, marginTop:16 }}>
              <button className="btn btn-green" style={{ flex:1, padding:12 }} onClick={()=>navigate('/deposit')}>💰 Deposit</button>
              <button className="btn btn-orange" style={{ flex:1, padding:12 }}>🏧 Withdraw</button>
            </div>
          </div>

          {/* Statistics */}
          <div className="wcard">
            <div className="section-header">
              <div className="section-title">Statistics</div>
              <div style={{ display:'flex', gap:6 }}>
                <button className="flag-btn active" style={{ fontSize:11 }}>🇮🇳 IN</button>
                <button className="flag-btn inactive" style={{ fontSize:11 }}>🇺🇸 US</button>
              </div>
            </div>
            <p style={{ fontSize:11, color:'#9ca3af', marginBottom:16 }}>Performance metrics are calculated based on realised transactions and may differ from live account balances.</p>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:13, color:'#2563eb', fontWeight:600, marginBottom:8 }}>Invested <span style={{ color:'#9ca3af', fontWeight:400 }}>INR</span></div>
                <div style={{ display:'flex', justifyContent:'center', marginBottom:8 }}><div className="donut"></div></div>
                <div style={{ fontSize:18, fontWeight:700, color:'#f97316' }}>₹0.00</div>
                <div style={{ fontSize:12, color:'#9ca3af' }}>Invested</div>
              </div>
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:13, color:'#374151', fontWeight:600, marginBottom:8 }}>Trades <span style={{ color:'#9ca3af', fontWeight:400 }}>ROI</span></div>
                <div style={{ display:'flex', justifyContent:'center', marginBottom:8 }}><div className="donut2"></div></div>
                <div style={{ fontSize:12, color:'#9ca3af', marginTop:8 }}>No trades yet</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Fund Records */}
        <div className="wcard">
          <div className="section-header">
            <div className="section-title"><span style={{ color:'#2563eb' }}>📑</span> Fund Records</div>
            <button style={{ fontSize:16, background:'none', border:'none', cursor:'pointer' }}>🔄</button>
          </div>
          <div style={{ display:'flex', gap:6, marginBottom:12, flexWrap:'wrap' }}>
            {['All','Today','7D','30D','90D'].map(t=>(
              <button key={t} onClick={()=>setFundTab(t)} style={{ padding:'4px 12px', borderRadius:6, border:'1px solid #d1d5db', background:fundTab===t?'#6c2bd9':'white', color:fundTab===t?'white':'#374151', fontSize:12, cursor:'pointer', fontWeight:fundTab===t?600:400 }}>{t}</button>
            ))}
            <input type="date" style={{ border:'1px solid #d1d5db', borderRadius:6, padding:'4px 8px', fontSize:12, color:'#374151', outline:'none' }} placeholder="mm/dd/yyyy" />
            <input type="date" style={{ border:'1px solid #d1d5db', borderRadius:6, padding:'4px 8px', fontSize:12, color:'#374151', outline:'none' }} placeholder="mm/dd/yyyy" />
            <button style={{ padding:'4px 12px', border:'1px solid #d1d5db', borderRadius:6, background:'white', fontSize:12, cursor:'pointer' }}>Clear</button>
          </div>
          <div style={{ fontSize:13, color:'#6b7280', marginBottom:16 }}>0 records • Total: <span style={{ fontWeight:600, color:'#374151' }}>0.00</span></div>
          <div className="no-data">No data.</div>
        </div>
      </div>
      <ChatWidget open={chatOpen} onClose={()=>setChatOpen(false)} />
      <div className="contact-float" onClick={()=>setChatOpen(true)}>
        <span style={{ fontSize:16 }}>💬</span><span>Contact</span><span>us</span>
      </div>
      <div style={{ textAlign:'center', padding:'10px 0', fontSize:12, color:'rgba(255,255,255,0.3)' }}>© 2025.</div>
    </div>
  );
}
