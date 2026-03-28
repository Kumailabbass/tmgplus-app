import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      const user = await login(mobile, password);
      navigate(user.role === 'admin' ? '/admin' : (user.kycStatus === 'approved' ? '/' : '/kyc'));
    } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sign in to TMGPLUS</h1>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="light-label">Username *</label>
            <div style={{ display:'flex', gap:0 }}>
              <div style={{ background:'#f3f4f6', border:'1px solid #d1d5db', borderRight:'none', borderRadius:'8px 0 0 8px', padding:'10px 12px', display:'flex', alignItems:'center', gap:6, fontSize:13, color:'#374151', whiteSpace:'nowrap' }}>
                🇮🇳 + 91
              </div>
              <input style={{ flex:1, border:'1px solid #d1d5db', borderLeft:'none', borderRadius:'0 8px 8px 0', padding:'10px 14px', color:'#1a1a2e', fontSize:14, outline:'none' }} placeholder="Enter mobile number" value={mobile} onChange={e=>setMobile(e.target.value)} required />
            </div>
          </div>
          <div className="form-group">
            <label className="light-label">Password *</label>
            <div style={{ position:'relative' }}>
              <input style={{ width:'100%', border:'1px solid #d1d5db', borderRadius:8, padding:'10px 40px 10px 14px', color:'#1a1a2e', fontSize:14, outline:'none', background: error ? '#fff5f5' : 'white' }} type={show ? 'text' : 'password'} placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} required />
              <button type="button" onClick={()=>setShow(!show)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#9ca3af', fontSize:16 }}>{show ? '🙈' : '👁️'}</button>
            </div>
            {error && <div style={{ color:'#ef4444', fontSize:12, marginTop:4 }}>Password is required.</div>}
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16 }}>
            <input type="checkbox" id="rem" checked={remember} onChange={e=>setRemember(e.target.checked)} />
            <label htmlFor="rem" style={{ fontSize:13, color:'#374151', cursor:'pointer' }}>Remember Me</label>
          </div>
          <button className="btn btn-blue" style={{ width:'100%', padding:14, fontSize:15, borderRadius:8 }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
          <p style={{ textAlign:'center', fontSize:12, color:'#9ca3af', marginTop:10 }}>I agree to the <span style={{ color:'#6c2bd9', cursor:'pointer' }}>Terms & Condition</span></p>
        </form>
        <div style={{ textAlign:'center', marginTop:16 }}>
          <p style={{ fontSize:15, fontWeight:600, color:'#374151', marginBottom:6 }}>New to TMGPLUS?</p>
          <Link to="/register" style={{ color:'#6c2bd9', fontWeight:500, textDecoration:'none' }}>Register now</Link>
          <div style={{ color:'#d1d5db', margin:'12px 0' }}>— or —</div>
          <Link to="/login" style={{ color:'#6c2bd9', fontSize:13 }}>Forgot your password or can't sign in?</Link>
        </div>
      </div>
    </div>
  );
}
