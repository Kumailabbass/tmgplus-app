import { useEffect, useState, useRef } from "react";
import AdminLayout from "../../components/AdminLayout";
import api from "../../api";

export default function AdminChat() {
  const [users, setUsers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [msg, setMsg] = useState("");
  const fileInputRef = useRef();
  const chatBoxRef = useRef();

  useEffect(() => {
    api.get("/chat/all-users").then((r) => setUsers(r.data));
  }, []);

  const openChat = async (u) => {
    setSelected(u);
    const r = await api.get(`/chat/messages/${u.id}`);
    setMessages(r.data);
    setTimeout(() => {
      if (chatBoxRef.current) {
        chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
      }
    }, 100);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const reply = async (e) => {
    e.preventDefault();
    if (!text.trim() && !selectedImage) return;

    const formData = new FormData();
    if (text.trim()) formData.append("message", text);
    if (selectedImage) formData.append("image", selectedImage);

    try {
      await api.post(`/chat/reply/${selected.id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setText("");
      removeImage();
      const r = await api.get(`/chat/messages/${selected.id}`);
      setMessages(r.data);
      setTimeout(() => {
        if (chatBoxRef.current) {
          chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
        }
      }, 100);
    } catch (error) {
      console.error("Error sending reply:", error);
      setMsg("Failed to send message");
      setTimeout(() => setMsg(""), 3000);
    }
  };

  return (
    <AdminLayout>
      <div className="admin-page-title">Chat Support</div>
      {msg && <div className="alert alert-success">{msg}</div>}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "260px 1fr",
          gap: 16,
          height: "calc(100vh - 160px)",
          minHeight: 400,
        }}
      >
        <div className="wcard" style={{ overflow: "auto" }}>
          <div
            style={{
              fontWeight: 600,
              fontSize: 14,
              marginBottom: 12,
              color: "#1a1a2e",
            }}
          >
            👥 Users with chats
          </div>
          {users.length === 0 && <div className="no-data">No active chats</div>}
          {users.map((u) => (
            <div
              key={u.id}
              onClick={() => openChat(u)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 8px",
                borderRadius: 8,
                cursor: "pointer",
                background: selected?.id === u.id ? "#ede9fe" : "transparent",
                marginBottom: 4,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: "#6c2bd9",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: 13,
                  color: "white",
                }}
              >
                {u.name ? u.name[0] : "U"}
              </div>
              <div>
                <div
                  style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e" }}
                >
                  {u.name}
                </div>
                <div style={{ fontSize: 11, color: "#9ca3af" }}>
                  {u.mobile ? `+91 ${u.mobile}` : "No mobile"}
                  {u.referral_code && (
                    <span
                      style={{ marginLeft: 4, fontSize: 10, color: "#f59e0b" }}
                    >
                      🎁 {u.referral_code}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div
          className="wcard"
          style={{ display: "flex", flexDirection: "column" }}
        >
          {!selected ? (
            <div className="no-data" style={{ flex: 1 }}>
              Select a user to view chat
            </div>
          ) : (
            <>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 15,
                  marginBottom: 12,
                  color: "#1a1a2e",
                  borderBottom: "1px solid #e5e7eb",
                  paddingBottom: 10,
                }}
              >
                {selected.name} —{" "}
                {selected.mobile ? `+91 ${selected.mobile}` : "No mobile"}
                {selected.referral_code && (
                  <span
                    style={{ marginLeft: 10, fontSize: 12, color: "#f59e0b" }}
                  >
                    🎁 Ref: {selected.referral_code}
                  </span>
                )}
              </div>
              <div
                ref={chatBoxRef}
                className="chat-box"
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "12px",
                  background: "#f9fafb",
                }}
              >
                {messages.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      marginBottom: 12,
                      textAlign: m.sender_role === "user" ? "left" : "right",
                    }}
                  >
                    <div
                      style={{
                        display: "inline-block",
                        maxWidth: "85%",
                        background:
                          m.sender_role === "user" ? "white" : "#6c2bd9",
                        color: m.sender_role === "user" ? "#1a1a2e" : "white",
                        borderRadius: 12,
                        padding: "8px 12px",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 11,
                          marginBottom: 4,
                          fontWeight: 600,
                        }}
                      >
                        {m.sender_role === "user" ? selected.name : "Admin"}
                      </div>
                      {m.message && (
                        <div style={{ fontSize: 13, wordBreak: "break-word" }}>
                          {m.message}
                        </div>
                      )}
                      {m.image_url && (
                        <div style={{ marginTop: 8 }}>
                          <img
                            src={`http://localhost:5000${m.image_url}`}
                            alt="Uploaded"
                            style={{
                              maxWidth: "100%",
                              maxHeight: 150,
                              borderRadius: 8,
                              cursor: "pointer",
                            }}
                            onClick={() =>
                              window.open(
                                `http://localhost:5000${m.image_url}`,
                                "_blank"
                              )
                            }
                          />
                        </div>
                      )}
                      <div style={{ fontSize: 10, opacity: 0.7, marginTop: 4 }}>
                        {new Date(m.created_at).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </div>
                    </div>
                  </div>
                ))}
                {messages.length === 0 && (
                  <div className="no-data">No messages</div>
                )}
              </div>

              {imagePreview && (
                <div
                  style={{
                    padding: "8px 12px",
                    background: "#f3f4f6",
                    borderTop: "1px solid #e5e7eb",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <img
                    src={imagePreview}
                    alt="Preview"
                    style={{
                      width: 40,
                      height: 40,
                      objectFit: "cover",
                      borderRadius: 4,
                    }}
                  />
                  <span style={{ fontSize: 12, flex: 1 }}>
                    Image ready to send
                  </span>
                  <button
                    onClick={removeImage}
                    style={{
                      background: "none",
                      border: "none",
                      fontSize: 18,
                      cursor: "pointer",
                      color: "#ef4444",
                    }}
                  >
                    ×
                  </button>
                </div>
              )}

              <form
                onSubmit={reply}
                style={{ display: "flex", gap: 8, marginTop: 12 }}
              >
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    background: "#f3f4f6",
                    border: "1px solid #d1d5db",
                    borderRadius: 8,
                    padding: "8px 12px",
                    cursor: "pointer",
                    fontSize: 18,
                  }}
                >
                  📷
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageSelect}
                  accept="image/*"
                  style={{ display: "none" }}
                />
                <input
                  style={{
                    flex: 1,
                    border: "1px solid #d1d5db",
                    borderRadius: 8,
                    padding: "10px 14px",
                    fontSize: 13,
                    outline: "none",
                    color: "#1a1a2e",
                  }}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type reply..."
                />
                <button
                  className="btn btn-primary"
                  style={{
                    padding: "10px 18px",
                    background: "#6c2bd9",
                    color: "white",
                    border: "none",
                    borderRadius: 8,
                    cursor: "pointer",
                  }}
                >
                  Send
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
