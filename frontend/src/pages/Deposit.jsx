import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import ChatWidget from '../components/ChatWidget';
import api from '../api';

const TABS = ['All','Success','Pending','Awaiting','Approved','Rejected','Failed'];
const GUIDELINES = `Deposit Guidelines & Notice

1. Regulatory Compliance Statement
In accordance with the financial regulatory requirements of the Securities and Exchange Board of India (SEBI) and the Reserve Bank of India (RBI), all FII-QIB joint accounts must conduct deposits and settlements through authorized, regulated custodian accounts.
All user deposits are subject to mandatory monitoring, verification, and compliance checks under AML (Anti-Money Laundering) and KYC (Know Your Customer) standards.

⚠ 2. Pre-Deposit Notice
To ensure the secure and compliant handling of your funds, always contact live customer support or your assigned trading representative before making any transfer to obtain the latest authorized bank account details.
Deposits made without prior verification may result in delays, additional review, or fund reversals.

⏰ 3. Deposit Hours
Live Customer Support Hours:
Working Days: 9:15 AM – 6:00 PM
Public Holidays: 1:30 PM – 6:00 PM

💰 4. Minimum Deposit Amount
The minimum deposit requirement is determined by internal company policy and may vary based on account type, currency, or jurisdiction.
Please confirm the current minimum threshold with customer support before initiating a transaction.

🏦 5. Banking & Payment Channel Policy
*Processing time may vary depending on the selected financial institution or payment method.
*Certain transactions, particularly large deposits, may require additional verification or payment proof.
*The company reserves the right to delay, review, or reject any transaction that does not meet AML/CTF (Counter-Terrorism Financing) standards.
*Banking or service fees may apply depending on the chosen transfer method or currency.`;

export default function Deposit() {
  const [deposits, setDeposits] = useState([]);
  const [tab, setTab] = useState('All');
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(()=>{ api.get('/deposits').then(r=>setDeposits(r.data)); },[]);

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%)' }}>
      <Navbar onChatOpen={()=>setChatOpen(true)} />
      <div style={{ padding:20 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:16 }}>
          <div style={{ fontSize:20 }}>←</div>
          <div style={{ fontWeight:700, fontSize:18, color:'white' }}>Deposit</div>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }}>
          {/* Left */}
          <div>
            <div className="wcard" style={{ marginBottom:16 }}>
              <p style={{ fontSize:13, color:'#6b7280', lineHeight:1.6, marginBottom:16 }}>
                In accordance with the regulations of the financial management regulations, all institutional trading funds must undergo the required audits and be deposited into approved regulatory accounts. Before making a deposit, please book an appointment through the Customer Service section in the app or contact your dedicated relationship manager for assistance.
              </p>
              <button className="btn btn-blue" style={{ width:'100%', padding:12, borderRadius:8 }} onClick={()=>setChatOpen(true)}>
                Contact support
              </button>
            </div>
            <div className="wcard">
              <div className="section-header">
                <div className="section-title"><span style={{ color:'#2563eb' }}>💳</span> Deposit Records</div>
                <button style={{ width:32, height:32, background:'#6c2bd9', border:'none', borderRadius:'50%', color:'white', cursor:'pointer', fontSize:14 }}>🔄</button>
              </div>
              <div className="tabs">
                {TABS.map(t=>(
                  <button key={t} className={`tab-btn ${tab===t?'active':''}`} onClick={()=>setTab(t)}>{t}</button>
                ))}
              </div>
              {deposits.length===0 ? <div className="no-data">No data.</div> : (
                <table>
                  <thead><tr><th>Amount</th><th>UTR</th><th>Status</th><th>Date</th></tr></thead>
                  <tbody>
                    {deposits.map(d=>(
                      <tr key={d.id}>
                        <td style={{ color:'#16a34a', fontWeight:600 }}>₹{parseFloat(d.amount).toLocaleString('en-IN')}</td>
                        <td style={{ color:'#9ca3af', fontSize:12 }}>{d.utr_number||'-'}</td>
                        <td><span className={`badge badge-${d.status==='approved'?'green':d.status==='rejected'?'red':'orange'}`}>{d.status}</span></td>
                        <td style={{ color:'#9ca3af', fontSize:12 }}>{new Date(d.created_at).toLocaleDateString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
          {/* Right: Guidelines */}
          <div className="wcard">
            <pre style={{ fontSize:12, color:'#374151', whiteSpace:'pre-wrap', lineHeight:1.7, fontFamily:'Inter,sans-serif' }}>{GUIDELINES}</pre>
          </div>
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
