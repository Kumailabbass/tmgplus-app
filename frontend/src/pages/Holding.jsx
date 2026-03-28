import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ChatWidget from '../components/ChatWidget';
import api from '../api';

const TABS = ['All','Holding','Sold','Done','Pending','Awaiting','Unsettled','Pending Payment','Listing','Rejected','Settle'];

export default function Holding() {
  const [deposits, setDeposits] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [tab, setTab] = useState('All');
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(()=>{
    api.get('/deposits').then(r=>setDeposits(r.data));
    api.get('/withdrawals').then(r=>setWithdrawals(r.data));
  },[]);

  const all = [...deposits.map(d=>({...d,type:'deposit'})), ...withdrawals.map(w=>({...w,type:'withdrawal'}))].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at));

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%)' }}>
      <Navbar onChatOpen={()=>setChatOpen(true)} />
      <div style={{ padding:20 }}>
        <div className="wcard">
          <div className="section-header" style={{ marginBottom:16 }}>
            <div className="section-title">
              <span>📋</span> Transactions
            </div>
            <div style={{ display:'flex', gap:8 }}>
              <button className="btn btn-primary" style={{ width:36, height:36, padding:0, borderRadius:'50%', fontSize:16 }}>🔍</button>
              <button className="btn btn-primary" style={{ width:36, height:36, padding:0, borderRadius:'50%', fontSize:16 }}>🔄</button>
            </div>
          </div>
          <div className="tabs">
            {TABS.map(t=>(
              <button key={t} className={`tab-btn ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t}</button>
            ))}
          </div>
          {all.length === 0 ? (
            <div className="no-data">No data.</div>
          ) : (
            <table>
              <thead><tr><th>Type</th><th>Amount</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {all.map(r=>(
                  <tr key={`${r.type}-${r.id}`}>
                    <td><span className={r.type==='deposit'?'badge badge-green':'badge badge-orange'}>{r.type==='deposit'?'Deposit':'Withdrawal'}</span></td>
                    <td style={{ fontWeight:600, color:r.type==='deposit'?'#16a34a':'#ea580c' }}>₹{parseFloat(r.amount).toLocaleString('en-IN')}</td>
                    <td><span className={`badge badge-${r.status==='approved'?'green':r.status==='rejected'?'red':'orange'}`}>{r.status}</span></td>
                    <td style={{ color:'#9ca3af', fontSize:12 }}>{new Date(r.created_at).toLocaleDateString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <ChatWidget open={chatOpen} onClose={()=>setChatOpen(false)} />
      <div className="contact-float" onClick={()=>setChatOpen(true)}>
        <span style={{ fontSize:16 }}>💬</span><span>Contact</span><span>us</span>
      </div>
    </div>
  );
}
