import { useAuth } from "../../../contexts/AuthContext";
import { formatTime } from "../../../utils/formatTime";
import { useEffect, useRef } from "react";

const Messages = ({ messages = [] }) => {
  const { user } = useAuth();
  const CURRENT_USER_ID = user?._id;
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="messages">
      {messages.map((msg, index) => {
        const senderId =
          typeof msg.sender === "string" ? msg.sender : msg.sender?._id;

        const isSent = senderId === CURRENT_USER_ID;

        const status = msg.status || "sent"; // ✅ default

        return (
          <div
            key={msg._id || `${senderId}-${index}`} // ✅ safe key
            className={`msg ${isSent ? "sent" : "received"}`}
          >
            {msg.type === "audio" && msg.audio ? (
              <audio controls src={msg.audio} />
            ) : (
              <span className="msg-text">{msg.text}</span>
            )}

            {/* TIME + STATUS */}
            <span className="msg-time">
              {formatTime(msg.createdAt || new Date())}

              {isSent && (
                <span className={`ticks ${status}`}>
                  {status === "sent" && "✔"}
                  {status === "delivered" && "✔✔"}
                  {status === "read" && "✔✔"}
                </span>
              )}
            </span>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default Messages;
