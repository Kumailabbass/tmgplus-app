import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';
export default function AdminKYC() {
  const [records, setRecords] = useState([]); const [msg, setMsg] = useState('');
  const load = ()=>api.get('/kyc').then(r=>setRecords(r.data));
  useEffect(()=>{ load(); },[]);
  const approve = async id=>{ await api.post(`/kyc/approve/${id}`); setMsg('KYC Approved!'); load(); setTimeout(()=>setMsg(''),2000); };
  const reject = async id=>{ const r=prompt('Rejection reason:'); if(!r) return; await api.post(`/kyc/reject/${id}`,{remarks:r}); setMsg('KYC Rejected'); load(); setTimeout(()=>setMsg(''),2000); };
  return <AdminLayout><div className="admin-page-title">KYC Management</div>{msg&&<div className="alert alert-success">{msg}</div>}<div className="wcard" style={{ overflowX:'auto' }}><table><thead><tr><th>Name</th><th>Mobile</th><th>Aadhaar</th><th>PAN</th><th>Status</th><th>Date</th><th>Actions</th></tr></thead><tbody>{records.map(r=><tr key={r.id}><td style={{ fontWeight:600,color:'#1a1a2e' }}>{r.name}</td><td style={{ color:'#6b7280',fontSize:13 }}>+91 {r.mobile}</td><td style={{ fontSize:13 }}>{r.aadhaar_number||'-'}</td><td style={{ fontSize:13 }}>{r.pan_number||'-'}</td><td><span className={`badge badge-${r.status==='approved'?'green':r.status==='rejected'?'red':'orange'}`}>{r.status}</span></td><td style={{ fontSize:12,color:'#9ca3af' }}>{new Date(r.created_at).toLocaleDateString('en-IN')}</td><td>{r.status==='pending'&&<div style={{ display:'flex',gap:6 }}><button className="btn btn-green" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>approve(r.user_id)}>Approve</button><button className="btn btn-red" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>reject(r.user_id)}>Reject</button></div>}</td></tr>)}{records.length===0&&<tr><td colSpan={7} className="no-data">No KYC records</td></tr>}</tbody></table></div></AdminLayout>;
}
