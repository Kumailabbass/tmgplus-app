import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';
export default function AdminDashboard() {
  const [s, setS] = useState(null);
  useEffect(()=>{ api.get('/admin/stats').then(r=>setS(r.data)); },[]);
  const cards = s?[['Total Users',s.totalUsers,'👥','#a78bfa'],['KYC Pending',s.kycPending,'🪪','#f97316'],['Deposits Pending',`${s.depositsPending} (₹${s.depositsAmount?.toLocaleString('en-IN')})`,'💰','#22c55e'],['Withdrawals Pending',`${s.withdrawalsPending} (₹${s.withdrawalsAmount?.toLocaleString('en-IN')})`,'🏧','#f97316'],['Loans Pending',s.loansPending,'🏦','#60a5fa'],['Total User Balance',`₹${s.totalUserBalance?.toLocaleString('en-IN')}`,'💎','#22c55e']]:[];
  return <AdminLayout><div className="admin-page-title">Admin Dashboard</div>{!s?<div className="loading"><div className="spinner"></div></div>:<div className="admin-stats-grid">{cards.map(([l,v,i,c])=><div key={l} className="admin-stat"><div style={{ fontSize:24,marginBottom:6 }}>{i}</div><div className="lbl">{l}</div><div className="val" style={{ color:c,fontSize:18 }}>{v}</div></div>)}</div>}</AdminLayout>;
}
