import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import api from '../api';

export default function KYC() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ aadhaarNumber:'', panNumber:'', aadhaarImage:'', panImage:'' });
  const [msg, setMsg] = useState(''); const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try { await api.post('/kyc/submit', form); setUser({...user,kycStatus:'pending'}); setMsg('KYC submitted! Awaiting admin approval.'); }
    catch(err) { setError(err.response?.data?.message||'Error'); }
    finally { setLoading(false); }
  };
  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'linear-gradient(135deg,#1a0533 0%,#2d0a5e 100%)', padding:20 }}>
      <div style={{ width:'100%', maxWidth:500 }}>
        <div style={{ textAlign:'center', marginBottom:28 }}>
          <div style={{ fontSize:48 }}>🪪</div>
          <h1 style={{ fontSize:24, fontWeight:700, marginTop:10 }}>KYC Verification</h1>
          <p style={{ color:'rgba(255,255,255,0.5)', fontSize:13, marginTop:6 }}>Complete your KYC to access all platform features</p>
        </div>
        <div className="wcard">
          {user?.kycStatus==='pending' && <div className="alert alert-warn">⏳ Your KYC is under review. Please wait.</div>}
          {user?.kycStatus==='rejected' && <div className="alert alert-error">❌ KYC rejected. Please resubmit.</div>}
          {user?.kycStatus==='approved' && <div className="alert alert-success">✅ KYC approved! <button className="btn btn-primary" style={{ padding:'4px 12px', marginLeft:8 }} onClick={()=>navigate('/')}>Go to Dashboard</button></div>}
          {msg && <div className="alert alert-success">{msg}</div>}
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group"><label className="light-label">Aadhaar Number</label><input className="input" placeholder="12-digit Aadhaar number" value={form.aadhaarNumber} onChange={e=>setForm({...form,aadhaarNumber:e.target.value})} /></div>
            <div className="form-group"><label className="light-label">PAN Number</label><input className="input" placeholder="PAN card number (e.g. ABCDE1234F)" value={form.panNumber} onChange={e=>setForm({...form,panNumber:e.target.value})} /></div>
            <div className="form-group"><label className="light-label">Aadhaar Image URL</label><input className="input" placeholder="Paste image link" value={form.aadhaarImage} onChange={e=>setForm({...form,aadhaarImage:e.target.value})} /></div>
            <div className="form-group"><label className="light-label">PAN Image URL</label><input className="input" placeholder="Paste image link" value={form.panImage} onChange={e=>setForm({...form,panImage:e.target.value})} /></div>
            <button className="btn btn-primary" style={{ width:'100%', padding:14, marginTop:4 }} disabled={loading||user?.kycStatus==='pending'}>{loading?'Submitting...':'Submit KYC'}</button>
          </form>
        </div>
      </div>
    </div>
  );
}
