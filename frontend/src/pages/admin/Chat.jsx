import { useEffect, useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';
export default function AdminChat() {
  const [users, setUsers] = useState([]); const [selected, setSelected] = useState(null); const [messages, setMessages] = useState([]); const [text, setText] = useState(''); const [msg, setMsg] = useState('');
  useEffect(()=>{ api.get('/chat/all-users').then(r=>setUsers(r.data)); },[]);
  const openChat = async u=>{ setSelected(u); const r=await api.get(`/chat/messages/${u.id}`); setMessages(r.data); };
  const reply = async e=>{ e.preventDefault(); if(!text.trim()) return; await api.post(`/chat/reply/${selected.id}`,{message:text}); setText(''); const r=await api.get(`/chat/messages/${selected.id}`); setMessages(r.data); };
  return (
    <AdminLayout>
      <div className="admin-page-title">Chat Support</div>
      {msg&&<div className="alert alert-success">{msg}</div>}
      <div style={{ display:'grid', gridTemplateColumns:'260px 1fr', gap:16, height:'calc(100vh - 160px)', minHeight:400 }}>
        <div className="wcard" style={{ overflow:'auto' }}>
          <div style={{ fontWeight:600, fontSize:14, marginBottom:12, color:'#1a1a2e' }}>👥 Users with chats</div>
          {users.length===0&&<div className="no-data">No active chats</div>}
          {users.map(u=>(
            <div key={u.id} onClick={()=>openChat(u)} style={{ display:'flex',alignItems:'center',gap:10,padding:'10px 8px',borderRadius:8,cursor:'pointer',background:selected?.id===u.id?'#ede9fe':'transparent',marginBottom:4 }}>
              <div style={{ width:36,height:36,background:'#6c2bd9',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:13,color:'white' }}>{u.name[0]}</div>
              <div><div style={{ fontSize:13,fontWeight:600,color:'#1a1a2e' }}>{u.name}</div><div style={{ fontSize:11,color:'#9ca3af' }}>+91 {u.mobile}</div></div>
            </div>
          ))}
        </div>
        <div className="wcard" style={{ display:'flex',flexDirection:'column' }}>
          {!selected ? (
            <div className="no-data" style={{ flex:1 }}>Select a user to view chat</div>
          ) : (<>
            <div style={{ fontWeight:700,fontSize:15,marginBottom:12,color:'#1a1a2e',borderBottom:'1px solid #e5e7eb',paddingBottom:10 }}>{selected.name} — +91 {selected.mobile}</div>
            <div className="chat-box" style={{ flex:1 }}>
              {messages.map(m=>(
                <div key={m.id} className={`chat-msg ${m.sender_role}`}>
                  <div className="bubble">{m.message}</div>
                  <div className="time">{new Date(m.created_at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</div>
                </div>
              ))}
              {messages.length===0&&<div className="no-data">No messages</div>}
            </div>
            <form onSubmit={reply} style={{ display:'flex',gap:8,marginTop:12 }}>
              <input style={{ flex:1,border:'1px solid #d1d5db',borderRadius:8,padding:'10px 14px',fontSize:13,outline:'none',color:'#1a1a2e' }} value={text} onChange={e=>setText(e.target.value)} placeholder="Type reply..." />
              <button className="btn btn-primary" style={{ padding:'10px 18px' }}>Send</button>
            </form>
          </>)}
        </div>
      </div>
    </AdminLayout>
  );
}
