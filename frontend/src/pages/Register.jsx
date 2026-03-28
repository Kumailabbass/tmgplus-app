import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [form, setForm] = useState({ name:'', mobile:'', password:'', confirmPassword:'', inviteCode:'' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError(''); 
    if (form.password !== form.confirmPassword) return setError('Passwords do not match');
    setLoading(true);
    try {
      const r = await api.post('/auth/register', form);
      setUser(r.data); navigate('/kyc');
    } catch(err) { setError(err.response?.data?.message || 'Registration failed'); }
    finally { setLoading(false); }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Register on TMGPLUS</h1>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          {[['name','Full Name','text'],['mobile','Mobile Number','text'],['password','Password','password'],['confirmPassword','Confirm Password','password'],['inviteCode','Invite Code','text']].map(([key,label,type])=>(
            <div className="form-group" key={key}>
              <label className="light-label">{label} *</label>
              {key === 'mobile' ? (
                <div style={{ display:'flex' }}>
                  <div style={{ background:'#f3f4f6', border:'1px solid #d1d5db', borderRight:'none', borderRadius:'8px 0 0 8px', padding:'10px 12px', fontSize:13, color:'#374151', whiteSpace:'nowrap' }}>🇮🇳 +91</div>
                  <input style={{ flex:1, border:'1px solid #d1d5db', borderLeft:'none', borderRadius:'0 8px 8px 0', padding:'10px 14px', fontSize:14, outline:'none' }} type={type} placeholder={label} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} required />
                </div>
              ) : (
                <input className="input" type={type} placeholder={key==='inviteCode'?'Enter invite code (e.g. 888888)':label} value={form[key]} onChange={e=>setForm({...form,[key]:e.target.value})} required />
              )}
            </div>
          ))}
          <button className="btn btn-blue" style={{ width:'100%', padding:14, fontSize:15, borderRadius:8, marginTop:4 }} disabled={loading}>{loading?'Creating...':'Register'}</button>
        </form>
        <p style={{ textAlign:'center', marginTop:16, fontSize:13, color:'#6b7280' }}>
          Already have an account? <Link to="/login" style={{ color:'#6c2bd9', fontWeight:500 }}>Login</Link>
        </p>
      </div>
    </div>
  );
}
