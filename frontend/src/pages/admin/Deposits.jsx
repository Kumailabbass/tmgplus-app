import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';
export default function AdminDeposits() {
  const [d, setD] = useState([]); const [msg, setMsg] = useState('');
  const load=()=>api.get('/deposits').then(r=>setD(r.data));
  useEffect(()=>{ load(); },[]);
  const approve = async id=>{ await api.post(`/deposits/approve/${id}`); setMsg('Approved! Balance updated.'); load(); setTimeout(()=>setMsg(''),2000); };
  const reject = async id=>{ const r=prompt('Reason:'); if(!r) return; await api.post(`/deposits/reject/${id}`,{remarks:r}); setMsg('Rejected'); load(); setTimeout(()=>setMsg(''),2000); };
  return <AdminLayout><div className="admin-page-title">Deposit Requests</div>{msg&&<div className="alert alert-success">{msg}</div>}<div className="wcard" style={{ overflowX:'auto' }}><table><thead><tr><th>User</th><th>Mobile</th><th>Amount</th><th>UTR</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>{d.map(r=><tr key={r.id}><td style={{ fontWeight:600,color:'#1a1a2e' }}>{r.name}</td><td style={{ color:'#6b7280',fontSize:13 }}>+91 {r.mobile}</td><td style={{ color:'#16a34a',fontWeight:600 }}>₹{parseFloat(r.amount).toLocaleString('en-IN')}</td><td style={{ fontSize:12,color:'#6b7280' }}>{r.utr_number||'-'}</td><td><span className={`badge badge-${r.status==='approved'?'green':r.status==='rejected'?'red':'orange'}`}>{r.status}</span></td><td style={{ fontSize:12,color:'#9ca3af' }}>{new Date(r.created_at).toLocaleDateString('en-IN')}</td><td>{r.status==='pending'&&<div style={{ display:'flex',gap:6 }}><button className="btn btn-green" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>approve(r.id)}>Approve</button><button className="btn btn-red" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>reject(r.id)}>Reject</button></div>}</td></tr>)}{d.length===0&&<tr><td colSpan={7} className="no-data">No deposits</td></tr>}</tbody></table></div></AdminLayout>;
}
