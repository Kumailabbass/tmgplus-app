import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';
export default function AdminWithdrawals() {
  const [w, setW] = useState([]); const [msg, setMsg] = useState('');
  const load=()=>api.get('/withdrawals').then(r=>setW(r.data));
  useEffect(()=>{ load(); },[]);
  const approve = async id=>{ await api.post(`/withdrawals/approve/${id}`); setMsg('Approved!'); load(); setTimeout(()=>setMsg(''),2000); };
  const reject = async id=>{ const r=prompt('Reason:'); if(!r) return; await api.post(`/withdrawals/reject/${id}`,{remarks:r}); setMsg('Rejected, amount refunded'); load(); setTimeout(()=>setMsg(''),2000); };
  return <AdminLayout><div className="admin-page-title">Withdrawal Requests</div>{msg&&<div className="alert alert-success">{msg}</div>}<div className="wcard" style={{ overflowX:'auto' }}><table><thead><tr><th>User</th><th>Amount</th><th>Account</th><th>IFSC</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>{w.map(r=><tr key={r.id}><td><div style={{ fontWeight:600,color:'#1a1a2e',fontSize:13 }}>{r.name}</div><div style={{ fontSize:11,color:'#9ca3af' }}>+91 {r.mobile}</div></td><td style={{ color:'#ea580c',fontWeight:600 }}>₹{parseFloat(r.amount).toLocaleString('en-IN')}</td><td style={{ fontSize:13 }}>{r.bank_account}</td><td style={{ fontSize:13 }}>{r.ifsc_code}</td><td><span className={`badge badge-${r.status==='approved'?'green':r.status==='rejected'?'red':'orange'}`}>{r.status}</span></td><td style={{ fontSize:12,color:'#9ca3af' }}>{new Date(r.created_at).toLocaleDateString('en-IN')}</td><td>{r.status==='pending'&&<div style={{ display:'flex',gap:6 }}><button className="btn btn-green" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>approve(r.id)}>Approve</button><button className="btn btn-red" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>reject(r.id)}>Reject</button></div>}</td></tr>)}{w.length===0&&<tr><td colSpan={7} className="no-data">No withdrawals</td></tr>}</tbody></table></div></AdminLayout>;
}
