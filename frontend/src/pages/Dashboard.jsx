import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import ChatWidget from '../components/ChatWidget';
import api from '../api';

const FEATURES = [
  { cls:'stock', icon:'📊', label:'Stock' },
  { cls:'otc', icon:'📡', label:'OTC' },
  { cls:'ipo', icon:'🏢', label:'IPO' },
  { cls:'deposit', icon:'₹', label:'Deposit', action:'deposit' },
  { cls:'support', icon:'🎧', label:'Support', action:'chat' },
  { cls:'loan', icon:'🏦', label:'Loan' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [chatOpen, setChatOpen] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [wForm, setWForm] = useState({ amount:'', bankAccount:'', ifscCode:'', accountHolder:'' });
  const [msg, setMsg] = useState('');

  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  const handleWithdraw = async (e) => {
    e.preventDefault();
    try {
      await api.post('/withdrawals', wForm);
      setMsg('Withdrawal request submitted!'); setShowWithdraw(false);
      setTimeout(()=>setMsg(''),3000);
    } catch(err) { setMsg(err.response?.data?.message||'Error'); }
  };

  const bal = parseFloat(user?.balance||0);

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%)' }}>
      <Navbar onChatOpen={()=>setChatOpen(true)} />
      <div style={{ padding:'0 20px 20px' }}>
        {/* User Info Bar */}
        <div style={{ background:'rgba(255,255,255,0.07)', borderRadius:12, padding:'16px 20px', margin:'16px 0', display:'flex', flexWrap:'wrap', gap:20, alignItems:'center' }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:44, height:44, background:'#6c2bd9', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:700, fontSize:16 }}>
              {user?.mobile?.slice(-2)}
            </div>
            <div>
              <div style={{ fontWeight:700, fontSize:16 }}>{user?.name} {user?.isVip && '👑'}</div>
              <div style={{ fontSize:12, color:'rgba(255,255,255,0.5)' }}>{greet} — keep the momentum.</div>
            </div>
          </div>
          <div style={{ display:'flex', gap:4, marginLeft:'auto' }}>
            <button style={{ background:'rgba(255,255,255,0.15)', border:'none', borderRadius:20, padding:'4px 12px', color:'white', fontSize:12, cursor:'pointer' }}>🇮🇳 IN</button>
            <button style={{ background:'transparent', border:'1px solid rgba(255,255,255,0.3)', borderRadius:20, padding:'4px 12px', color:'rgba(255,255,255,0.5)', fontSize:12, cursor:'pointer' }}>🇺🇸 US</button>
          </div>
        </div>

        {/* Balance Stats */}
        <div style={{ background:'rgba(255,255,255,0.07)', borderRadius:12, padding:'16px 24px', marginBottom:16 }}>
          <div style={{ display:'flex', flexWrap:'wrap', gap:32, alignItems:'center', marginBottom:16 }}>
            <div><div style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>Total Profit</div><div style={{ fontSize:22, fontWeight:700, color:'#f97316' }}>₹0.00</div></div>
            <div><div style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>Available Balance</div><div style={{ fontSize:22, fontWeight:700, color:'#f97316' }}>₹{bal.toLocaleString('en-IN',{minimumFractionDigits:2})}</div></div>
            {['Today','This Week','This Month'].map(p=>(
              <div key={p}><div style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>{p}</div><div style={{ fontSize:22, fontWeight:700, color:'#22c55e' }}>0.00%</div></div>
            ))}
            <div style={{ display:'flex', gap:10, marginLeft:'auto' }}>
              <button className="btn btn-green" style={{ padding:'10px 28px', fontSize:14, display:'flex', alignItems:'center', gap:6 }} onClick={()=>navigate('/deposit')}>
                💰 Deposit
              </button>
              <button className="btn btn-orange" style={{ padding:'10px 28px', fontSize:14, display:'flex', alignItems:'center', gap:6 }} onClick={()=>setShowWithdraw(true)}>
                🏧 Withdraw
              </button>
            </div>
          </div>
        </div>

        {/* Feature Boxes */}
        {msg && <div className="alert alert-success" style={{ marginBottom:12 }}>{msg}</div>}
        <div className="feature-grid">
          {FEATURES.map(f=>(
            <div key={f.label} className={`feature-box ${f.cls}`} onClick={()=>{ if(f.action==='deposit') navigate('/deposit'); if(f.action==='chat') setChatOpen(true); }}>
              <div className="icon">{f.icon}</div>
              <div>{f.label}</div>
            </div>
          ))}
        </div>

        {/* Market Summary */}
        <div style={{ background:'rgba(255,255,255,0.07)', borderRadius:12, padding:'20px', marginTop:8 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:15 }}>📉 Market Summary</div>
            <div style={{ display:'flex', gap:6 }}>
              <button style={{ background:'rgba(255,255,255,0.2)', border:'none', borderRadius:20, padding:'4px 12px', color:'white', fontSize:12, cursor:'pointer' }}>🇮🇳 IN</button>
              <button style={{ background:'transparent', border:'1px solid rgba(255,255,255,0.3)', borderRadius:20, padding:'4px 12px', color:'rgba(255,255,255,0.5)', fontSize:12, cursor:'pointer' }}>🇺🇸 US</button>
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))', gap:12 }}>
            {[{n:'SENSEX',v:'74,164.67',c:'-1,108.78 (-1.47%)',neg:true},{n:'NIFTY 50',v:'22,970.4',c:'-336.05 (-1.44%)',neg:true},{n:'NIFTY BANK',v:'52,467.3',c:'-1,240.8 (-2.31%)',neg:true},{n:'NIFTY SMLCAP',v:'14,823.45',c:'-234.5 (-1.56%)',neg:true}].map(idx=>(
              <div key={idx.n} style={{ background:'rgba(255,255,255,0.06)', borderRadius:10, padding:'14px 16px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
                  <span>🇮🇳</span>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13 }}>{idx.n}</div>
                    <div style={{ fontSize:11, color:'rgba(255,255,255,0.5)' }}>ININ</div>
                  </div>
                </div>
                <div style={{ fontSize:22, fontWeight:700 }}>{idx.v}</div>
                <div style={{ fontSize:12, color:idx.neg?'#ef4444':'#22c55e', marginTop:4 }}>● {idx.c}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.7)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:200 }}>
          <div style={{ background:'white', borderRadius:16, padding:28, width:'100%', maxWidth:420, color:'#1a1a2e' }}>
            <h3 style={{ marginBottom:20, color:'#6c2bd9' }}>🏧 Withdraw Funds</h3>
            <form onSubmit={handleWithdraw}>
              <div className="form-group"><label className="light-label">Amount (₹)</label><input className="input" type="number" placeholder="Enter amount" value={wForm.amount} onChange={e=>setWForm({...wForm,amount:e.target.value})} required /></div>
              <div className="form-group"><label className="light-label">Account Holder Name</label><input className="input" placeholder="Name" value={wForm.accountHolder} onChange={e=>setWForm({...wForm,accountHolder:e.target.value})} required /></div>
              <div className="form-group"><label className="light-label">Bank Account Number</label><input className="input" placeholder="Account number" value={wForm.bankAccount} onChange={e=>setWForm({...wForm,bankAccount:e.target.value})} required /></div>
              <div className="form-group"><label className="light-label">IFSC Code</label><input className="input" placeholder="IFSC code" value={wForm.ifscCode} onChange={e=>setWForm({...wForm,ifscCode:e.target.value})} required /></div>
              <div style={{ display:'flex', gap:10, marginTop:4 }}>
                <button type="button" className="btn btn-outline" style={{ flex:1 }} onClick={()=>setShowWithdraw(false)}>Cancel</button>
                <button type="submit" className="btn btn-orange" style={{ flex:1 }}>Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ChatWidget open={chatOpen} onClose={()=>setChatOpen(false)} />
      <div className="contact-float" onClick={()=>setChatOpen(true)}>
        <span style={{ fontSize:16 }}>💬</span>
        <span>Contact</span><span>us</span>
      </div>
      <div style={{ textAlign:'center', padding:'20px 0 10px', fontSize:12, color:'rgba(255,255,255,0.3)' }}>© 2025.</div>
    </div>
  );
}
