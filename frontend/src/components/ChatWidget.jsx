import { useState, useEffect, useRef } from 'react';
import api from '../api';

export default function ChatWidget({ open, onClose }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const ref = useRef();

  useEffect(() => {
    if (open) {
      api.get('/chat/messages').then(r => { setMessages(r.data); setTimeout(()=>ref.current?.scrollTo(0,ref.current.scrollHeight),100); });
    }
  }, [open]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    await api.post('/chat/messages', { message: text });
    setText('');
    const r = await api.get('/chat/messages');
    setMessages(r.data);
    setTimeout(()=>ref.current?.scrollTo(0,ref.current.scrollHeight),100);
  };

  if (!open) return null;

  return (
    <div style={{ position:'fixed', right:8, bottom:16, width:320, background:'white', borderRadius:16, boxShadow:'0 8px 40px rgba(0,0,0,0.3)', zIndex:300, overflow:'hidden' }}>
      <div style={{ background:'#6c2bd9', color:'white', padding:'14px 16px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div>
          <div style={{ fontWeight:700, fontSize:14 }}>💬 Contact Support</div>
          <div style={{ fontSize:11, opacity:0.8 }}>Working hours: 9:15 AM – 6:00 PM</div>
        </div>
        <button onClick={onClose} style={{ background:'none', border:'none', color:'white', fontSize:20, cursor:'pointer' }}>×</button>
      </div>
      <div ref={ref} className="chat-box" style={{ height:280, borderRadius:0 }}>
        {messages.length === 0 && <div className="no-data" style={{ color:'#9ca3af' }}>Send a message to get started</div>}
        {messages.map(m => (
          <div key={m.id} className={`chat-msg ${m.sender_role}`}>
            <div className="bubble">{m.message}</div>
            <div className="time">{new Date(m.created_at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</div>
          </div>
        ))}
      </div>
      <form onSubmit={send} style={{ display:'flex', gap:8, padding:12, borderTop:'1px solid #e5e7eb' }}>
        <input style={{ flex:1, border:'1px solid #d1d5db', borderRadius:8, padding:'8px 12px', fontSize:13, outline:'none' }} value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message..." />
        <button className="btn btn-primary" style={{ padding:'8px 14px' }}>Send</button>
      </form>
    </div>
  );
}
