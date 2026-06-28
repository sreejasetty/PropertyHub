import { useEffect, useState, useRef } from "react";
import API from "../services/api";

function Chat({ receiverId, propertyId }) {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  let senderId = localStorage.getItem("userId");

  try {
    const parsed = JSON.parse(senderId);
    senderId = parsed?._id || parsed;
  } catch {}

  senderId = senderId?.toString().trim();

  const bottomRef = useRef();

useEffect(() => {
  if (!receiverId || !propertyId) return;

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get(
        `/messages?propertyId=${propertyId}&receiverId=${receiverId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessages(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  fetchMessages();
}, [receiverId, propertyId]);

  // ✅ AUTO SCROLL
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ SEND MESSAGE
  const sendMessage = async () => {
    if (!message.trim()) return;

    const textToSend = message;
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/messages",
        {
          text: textToSend,
          receiver: receiverId,
          property: propertyId
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // ✅ update UI instantly
      setMessages((prev) => [...prev, res.data]);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100%",
      minHeight: 0
    }}>

      {/* MESSAGES */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "10px",
        background: "#f5f5f5"
      }}>

        {messages.map((m) => {

          const senderIdMsg = m.sender?._id || m.sender;
          const senderName = m.sender?.name || "User";

          const isMe =
            senderIdMsg?.toString().trim() === senderId?.toString().trim();

          return (
            <div
              key={m._id}
              style={{
                display: "flex",
                justifyContent: isMe ? "flex-end" : "flex-start",
                marginBottom: "10px"
              }}
            >
              <div style={{
                background: isMe ? "#2a5298" : "#e5e5ea",
                color: isMe ? "white" : "black",
                padding: "10px 14px",
                borderRadius: isMe
                  ? "15px 15px 0px 15px"
                  : "15px 15px 15px 0px",
                maxWidth: "70%"
              }}>
                <div>
                  <div style={{
                    fontSize: "12px",
                    fontWeight: "bold",
                    marginBottom: "3px",
                    opacity: 0.8
                  }}>
                    {isMe ? "You" : senderName}
                  </div>

                  {m.text}
                </div>
              </div>
            </div>
          );
        })}

        <div ref={bottomRef}></div>
      </div>

      {/* INPUT */}
      <div style={{
        display: "flex",
        padding: "10px",
        borderTop: "1px solid #ddd",
        background: "white"
      }}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "20px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "8px",
            background: "#2a5298",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "50%"
          }}
        >
          ➤
        </button>
      </div>

    </div>
  );
}

export default Chat;