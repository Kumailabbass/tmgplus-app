import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Navbar from '../components/Navbar';
import ChatWidget from '../components/ChatWidget';
import api from '../api';

export default function Market() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const bal = parseFloat(user?.balance||0);
  const borrowed = parseFloat(user?.borrowedFunds||0);

  useEffect(()=>{ api.get('/market').then(r=>setData(r.data)); },[]);

  return (
    <div style={{ minHeight:'100vh', background:'linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%)' }}>
      <Navbar onChatOpen={()=>setChatOpen(true)} />
      {!data ? <div className="loading"><div className="spinner"></div></div> : (
        <div style={{ display:'grid', gridTemplateColumns:'240px 1fr 240px', gap:16, padding:16 }}>
          {/* Left: Assets */}
          <div>
            <div className="wcard" style={{ marginBottom:12 }}>
              <div className="section-title" style={{ marginBottom:12 }}><span style={{ color:'#2563eb' }}>💼</span> Assets <span style={{ fontSize:14 }}>👁️</span></div>
              <div className="flag-toggle" style={{ marginBottom:10 }}>
                <button className="flag-btn active" style={{ fontSize:11 }}>🇮🇳 IN</button>
                <button className="flag-btn inactive" style={{ fontSize:11 }}>🇺🇸 US</button>
              </div>
              <div style={{ textAlign:'right', fontSize:11, color:'#9ca3af', marginBottom:8 }}>INR</div>
              {[['Available Balance',`₹${bal.toFixed(2)}`,'Cash'],['Current Investments','₹0.00','Invested',true],['Promotional Credits','₹0.00','Bonus',false,'#22c55e'],['Pending Funds','₹0.00','Frozen'],['Borrowed Funds',`₹${borrowed.toFixed(2)}`,'Loan',false,'#f97316'],['Pending Settlement','₹0.00','Outstanding']].map(([l,v,t,b,tc])=>(
                <div key={l} style={{ marginBottom:12 }}>
                  <div style={{ fontSize:11, color:'#9ca3af' }}>{l}</div>
                  <div style={{ fontSize:15, fontWeight:700, color:'#ef4444' }}>{v}</div>
                  <div style={{ fontSize:11, color:tc||'#9ca3af' }}>{t}</div>
                </div>
              ))}
            </div>
            {/* Sectors */}
            <div className="wcard">
              <div style={{ fontWeight:600, fontSize:13, marginBottom:12 }}>Stocks Sector</div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                {data.sectors.map(s=>(
                  <div key={s.name} style={{ background:'#f9fafb', borderRadius:8, padding:'10px 8px', textAlign:'center', cursor:'pointer' }}>
                    <div style={{ fontSize:10, color:'#374151', fontWeight:500, marginBottom:4 }}>{s.name}</div>
                    <div style={{ fontSize:12, fontWeight:600, color:s.change>=0?'#16a34a':'#ef4444' }}>{s.change>=0?'+':''}{s.change}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center: Chart */}
          <div>
            <div className="wcard" style={{ marginBottom:12 }}>
              <div className="section-header" style={{ marginBottom:12 }}>
                <div style={{ fontWeight:700, fontSize:14 }}>Major Indice</div>
                <div className="flag-toggle">
                  <button className="flag-btn active" style={{ fontSize:11 }}>🇮🇳 IN</button>
                  <button className="flag-btn inactive" style={{ fontSize:11 }}>🇺🇸 US</button>
                </div>
              </div>
              <div style={{ display:'flex', gap:10, marginBottom:16 }}>
                {data.indices.slice(0,3).map((idx,i)=>(
                  <div key={idx.name} onClick={()=>setSelected(i)} className="index-card" style={{ border:selected===i?'2px solid #6c2bd9':'2px solid #e5e7eb', cursor:'pointer', flex:1 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
                      <span>🇮🇳</span>
                      <div>
                        <div style={{ fontWeight:700, fontSize:12 }}>{idx.name}</div>
                        <div style={{ fontSize:10, color:'#9ca3af' }}>{idx.market}</div>
                      </div>
                    </div>
                    <div style={{ fontSize:18, fontWeight:700, color:'#1a1a2e' }}>{idx.value.toLocaleString('en-IN',{minimumFractionDigits:2})}</div>
                    <div style={{ fontSize:11, color:idx.change<0?'#ef4444':'#16a34a', marginTop:4 }}>● {idx.change} ({idx.changePercent}%)</div>
                  </div>
                ))}
              </div>
              {/* Selected Index Detail */}
              <div style={{ borderTop:'1px solid #e5e7eb', paddingTop:14 }}>
                <div style={{ fontWeight:700, fontSize:15 }}>{data.indices[selected]?.name}</div>
                <div style={{ fontSize:28, fontWeight:700, color:'#1a1a2e', margin:'6px 0' }}>{data.indices[selected]?.value.toLocaleString('en-IN',{minimumFractionDigits:2})}</div>
                <div style={{ fontSize:13, color:'#ef4444', marginBottom:12 }}>{data.indices[selected]?.change} ({data.indices[selected]?.changePercent}%)</div>
                <div className="chart-area">
                  <svg width="100%" height="100%" viewBox="0 0 600 140" preserveAspectRatio="none">
                    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22c55e" stopOpacity="0.3"/><stop offset="100%" stopColor="#22c55e" stopOpacity="0"/></linearGradient></defs>
                    <path d="M0,100 C50,90 100,70 150,80 S250,60 300,40 S400,20 450,30 S550,10 600,20" fill="none" stroke="#22c55e" strokeWidth="2"/>
                    <path d="M0,100 C50,90 100,70 150,80 S250,60 300,40 S400,20 450,30 S550,10 600,20 V140 H0 Z" fill="url(#g)"/>
                  </svg>
                </div>
                <div style={{ display:'flex', gap:6, alignItems:'center', marginTop:10 }}>
                  {['1D','1W','1M'].map(t=>(
                    <button key={t} style={{ padding:'4px 12px', borderRadius:6, border:'1px solid #d1d5db', background:t==='1D'?'#6c2bd9':'white', color:t==='1D'?'white':'#374151', fontSize:12, cursor:'pointer' }}>{t}</button>
                  ))}
                </div>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8, marginTop:12, fontSize:11, color:'#6b7280' }}>
                  <div><div>Symbol: {data.indices[selected]?.symbol}</div><div>Low: {(data.indices[selected]?.value*0.98).toFixed(2)}</div><div>Volume: 16,190,024</div></div>
                  <div><div>Market: {data.indices[selected]?.market}</div><div>Prev Open: 74,883.79</div></div>
                  <div><div>High: 74,904.91</div><div>Prev Close: 75,273.45</div></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Watchlist + Gainers/Losers */}
          <div>
            <div className="wcard" style={{ marginBottom:12 }}>
              <div style={{ fontWeight:700, fontSize:13, marginBottom:10 }}>⭐ Watch List</div>
              <div className="no-data" style={{ fontSize:12 }}>No data.</div>
            </div>
            <div className="wcard" style={{ marginBottom:12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                <div style={{ fontWeight:700, fontSize:13 }}>🏆 Top Gainer</div>
                <span className="badge badge-blue" style={{ fontSize:10 }}>NSE</span>
              </div>
              {data.topGainers.map(s=>(
                <div key={s.symbol} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'6px 0', borderBottom:'1px solid #f3f4f6' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:28, height:28, background:'#ede9fe', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, color:'#6c2bd9' }}>{s.symbol[0]}</div>
                    <div>
                      <div style={{ fontSize:11, fontWeight:600, color:'#1a1a2e' }}>{s.symbol}</div>
                      <div style={{ fontSize:10, color:'#9ca3af' }}>{s.name.slice(0,20)}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    <div style={{ fontSize:12, fontWeight:600, color:'#1a1a2e' }}>₹{s.price}</div>
                    <div style={{ fontSize:11, color:'#16a34a' }}>+{s.change}%</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="wcard">
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
                <div style={{ fontWeight:700, fontSize:13 }}>📉 Top Loser</div>
                <span className="badge badge-blue" style={{ fontSize:10 }}>NSE</span>
              </div>
              {data.topLosers.map(s=>(
                <div key={s.symbol} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'6px 0', borderBottom:'1px solid #f3f4f6' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <div style={{ width:28, height:28, background:'#fee2e2', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', fontSize:11, fontWeight:700, color:'#dc2626' }}>{s.symbol[0]}</div>
                    <div>
                      <div style={{ fontSize:11, fontWeight:600, color:'#1a1a2e' }}>{s.symbol}</div>
                      <div style={{ fontSize:10, color:'#9ca3af' }}>{s.name.slice(0,20)}</div>
                    </div>
                  </div>
                  <div style={{ textAlign:'right' }}>
                    <div style={{ fontSize:12, fontWeight:600, color:'#1a1a2e' }}>₹{s.price}</div>
                    <div style={{ fontSize:11, color:'#ef4444' }}>{s.change}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      <ChatWidget open={chatOpen} onClose={()=>setChatOpen(false)} />
      <div className="contact-float" onClick={()=>setChatOpen(true)}>
        <span style={{ fontSize:16 }}>💬</span><span>Contact</span><span>us</span>
      </div>
      <div style={{ textAlign:'center', padding:'10px 0', fontSize:12, color:'rgba(255,255,255,0.3)' }}>© 2025.</div>
    </div>
  );
}
