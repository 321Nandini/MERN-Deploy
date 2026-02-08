import React from "react";

const MessageBubble = ({ message }) => {
  return (
    <div className={`msg ${message.sender}`}>
      <span>{message.text}</span>
      {/* ✅ TIME */}
            <span className="msg-time">
              {formatTime(msg.createdAt)}
            </span>

      {message.sender === "sent" && (
        <span className={`ticks ${message.status}`}>
          {message.status === "sent" && "✔"}
          {message.status === "delivered" && "✔✔"}
          {message.status === "read" && "✔✔"}
        </span>
      )}
    </div>
  );
};

export default MessageBubble;
