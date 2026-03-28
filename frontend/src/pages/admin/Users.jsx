import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';
export default function AdminUsers() {
  const [users, setUsers] = useState([]); const [editing, setEditing] = useState(null); const [form, setForm] = useState({}); const [msg, setMsg] = useState('');
  const load = ()=>api.get('/users').then(r=>setUsers(r.data));
  useEffect(()=>{ load(); },[]);
  const save = async id=>{ try{ await api.patch(`/users/${id}`,form); setMsg('Updated!'); setEditing(null); load(); setTimeout(()=>setMsg(''),2000); }catch(e){ setMsg('Error'); } };
  const sb = s=>{ const m={active:'green',inactive:'orange',blocked:'red',approved:'green',pending:'orange',rejected:'red',not_submitted:'purple'}; return <span className={`badge badge-dark-${m[s]||'purple'}`} style={{ fontSize:11 }}>{s?.replace('_',' ').toUpperCase()}</span>; };
  return (
    <AdminLayout>
      <div className="admin-page-title">User Management</div>
      {msg&&<div className="alert alert-success">{msg}</div>}
      <div className="wcard" style={{ overflowX:'auto' }}>
        <table>
          <thead><tr><th>Name</th><th>Mobile</th><th>Balance</th><th>KYC</th><th>Status</th><th>VIP</th><th>Actions</th></tr></thead>
          <tbody>{users.filter(u=>u.role!=='admin').map(u=>(
            <tr key={u.id}>
              {editing===u.id?(<>
                <td colSpan={6}><div style={{ display:'flex',gap:8,flexWrap:'wrap' }}>
                  <input style={{ width:110,border:'1px solid #d1d5db',borderRadius:6,padding:'6px 10px',fontSize:13 }} type="number" value={form.balance} onChange={e=>setForm({...form,balance:e.target.value})} placeholder="Balance"/>
                  <select style={{ border:'1px solid #d1d5db',borderRadius:6,padding:'6px 10px',fontSize:13 }} value={form.accountStatus} onChange={e=>setForm({...form,accountStatus:e.target.value})}>
                    {['active','inactive','blocked'].map(s=><option key={s}>{s}</option>)}
                  </select>
                  <select style={{ border:'1px solid #d1d5db',borderRadius:6,padding:'6px 10px',fontSize:13 }} value={form.kycStatus} onChange={e=>setForm({...form,kycStatus:e.target.value})}>
                    {['not_submitted','pending','approved','rejected'].map(s=><option key={s}>{s}</option>)}
                  </select>
                  <label style={{ display:'flex',alignItems:'center',gap:4,fontSize:13 }}><input type="checkbox" checked={form.isVip} onChange={e=>setForm({...form,isVip:e.target.checked})}/>VIP</label>
                </div></td>
                <td><div style={{ display:'flex',gap:6 }}><button className="btn btn-green" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>save(u.id)}>Save</button><button className="btn btn-outline" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>setEditing(null)}>Cancel</button></div></td>
              </>):(<>
                <td style={{ fontWeight:600,color:'#1a1a2e' }}>{u.name}</td>
                <td style={{ color:'#6b7280',fontSize:13 }}>+91 {u.mobile}</td>
                <td style={{ color:'#16a34a',fontWeight:600 }}>₹{parseFloat(u.balance).toLocaleString('en-IN')}</td>
                <td>{sb(u.kyc_status)}</td><td>{sb(u.account_status)}</td>
                <td>{u.is_vip?'👑':'-'}</td>
                <td><button className="btn btn-primary" style={{ padding:'5px 12px',fontSize:12 }} onClick={()=>{ setEditing(u.id); setForm({balance:u.balance,accountStatus:u.account_status,kycStatus:u.kyc_status,isVip:u.is_vip}); }}>Edit</button></td>
              </>)}
            </tr>
          ))}</tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
