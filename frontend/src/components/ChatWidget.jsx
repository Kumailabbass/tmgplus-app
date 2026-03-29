import { useState, useEffect, useRef } from "react";
import api from "../api";

export default function ChatWidget({ open, onClose }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [referralCode, setReferralCode] = useState("");
  const [showReferral, setShowReferral] = useState(false);
  const ref = useRef();
  const fileInputRef = useRef();

  useEffect(() => {
    if (open) {
      fetchMessages();
      fetchReferralCode();
    }
  }, [open]);

  const fetchMessages = async () => {
    try {
      const r = await api.get("/chat/messages");
      setMessages(r.data);
      setTimeout(() => ref.current?.scrollTo(0, ref.current.scrollHeight), 100);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const fetchReferralCode = async () => {
    try {
      const r = await api.get("/chat/referral-code");
      if (r.data.referral_code) {
        setReferralCode(r.data.referral_code);
      }
    } catch (error) {
      console.error("Error fetching referral code:", error);
    }
  };

  const generateReferralCode = async () => {
    try {
      const r = await api.post("/chat/referral-code/generate");
      setReferralCode(r.data.referral_code);
      setShowReferral(true);
      setTimeout(() => setShowReferral(false), 3000);
    } catch (error) {
      console.error("Error generating referral code:", error);
    }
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

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() && !selectedImage) return;

    const formData = new FormData();
    if (text.trim()) formData.append("message", text);
    if (selectedImage) formData.append("image", selectedImage);
    if (referralCode) formData.append("referralCode", referralCode);

    try {
      await api.post("/chat/messages", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setText("");
      removeImage();
      await fetchMessages();
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    }
  };

  const copyReferralCode = () => {
    if (referralCode) {
      navigator.clipboard.writeText(referralCode);
      alert("Referral code copied!");
    }
  };

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        right: 8,
        bottom: 16,
        width: 360,
        background: "white",
        borderRadius: 16,
        boxShadow: "0 8px 40px rgba(0,0,0,0.3)",
        zIndex: 300,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#6c2bd9",
          color: "white",
          padding: "14px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>
            💬 Contact Support
          </div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>
            Working hours: 9:15 AM – 6:00 PM
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          ×
        </button>
      </div>

      {/* Referral Code Section */}
      <div
        style={{
          padding: "10px 12px",
          background: "#fef3c7",
          borderBottom: "1px solid #fde68a",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <span style={{ fontSize: 12, fontWeight: 600, color: "#92400e" }}>
              🎁 Your Referral Code:{" "}
            </span>
            {referralCode ? (
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#b45309",
                  cursor: "pointer",
                }}
                onClick={copyReferralCode}
              >
                {referralCode} 📋
              </span>
            ) : (
              <button
                onClick={generateReferralCode}
                style={{
                  fontSize: 11,
                  background: "#f59e0b",
                  color: "white",
                  border: "none",
                  borderRadius: 4,
                  padding: "2px 8px",
                  cursor: "pointer",
                }}
              >
                Generate Code
              </button>
            )}
          </div>
          {referralCode && (
            <button
              onClick={copyReferralCode}
              style={{
                fontSize: 11,
                background: "transparent",
                border: "1px solid #f59e0b",
                borderRadius: 4,
                padding: "2px 8px",
                cursor: "pointer",
                color: "#92400e",
              }}
            >
              Copy
            </button>
          )}
        </div>
        {showReferral && (
          <div style={{ fontSize: 11, color: "#065f46", marginTop: 4 }}>
            ✅ Referral code generated!
          </div>
        )}
      </div>

      <div
        ref={ref}
        className="chat-box"
        style={{
          height: 280,
          overflowY: "auto",
          padding: "12px",
          background: "#f9fafb",
        }}
      >
        {messages.length === 0 && (
          <div
            className="no-data"
            style={{ color: "#9ca3af", textAlign: "center", padding: "20px" }}
          >
            Send a message to get started
          </div>
        )}
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              marginBottom: 12,
              textAlign: m.sender_role === "user" ? "right" : "left",
            }}
          >
            <div
              style={{
                display: "inline-block",
                maxWidth: "85%",
                background: m.sender_role === "user" ? "#6c2bd9" : "white",
                color: m.sender_role === "user" ? "white" : "#1a1a2e",
                borderRadius: 12,
                padding: "8px 12px",
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
              }}
            >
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
              <div
                style={{
                  fontSize: 10,
                  opacity: 0.7,
                  marginTop: 4,
                  textAlign: "right",
                }}
              >
                {new Date(m.created_at).toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            </div>
          </div>
        ))}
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
          <span style={{ fontSize: 12, flex: 1 }}>Image ready to send</span>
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
        onSubmit={send}
        style={{
          display: "flex",
          gap: 8,
          padding: 12,
          borderTop: "1px solid #e5e7eb",
          background: "white",
        }}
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
            padding: "8px 12px",
            fontSize: 13,
            outline: "none",
          }}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
        />
        <button
          className="btn btn-primary"
          style={{
            padding: "8px 14px",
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
    </div>
  );
}
