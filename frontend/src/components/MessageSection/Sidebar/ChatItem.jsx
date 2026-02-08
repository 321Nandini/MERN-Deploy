import { formatTime } from "../../../utils/formatTime";

const ChatItem = ({ chat, title, avatar, isOnline, lastMsg, onClick }) => {
  return (
    <div className="chat-item" onClick={onClick}>
      <div className={`avatar ${isOnline ? "online" : ""}`}>
        <img src={avatar || "/p1.jpg"} alt={title || "avatar"} />
      </div>

      <div className="chat-info">
        <div className="chat-top">
          <h4>{title}</h4>
          {/* TIME: prefer lastMessage.createdAt, fallback to chat.updatedAt */}
          <span className="time">
            {formatTime(chat.lastMessage?.createdAt || chat.updatedAt)}
          </span>
        </div>

        {/*
          LAST MSG: many responses may return an unpopulated ObjectId for
          `chat.lastMessage`. Use the provided `lastMsg` prop when available,
          otherwise try `chat.lastMessage` (in case the server returned the
          message text inline) and finally fall back to a default.
        */}
        <p className="last-msg">
          {lastMsg ||
            chat.lastMessage?.text ||
            chat.lastMessage ||
            "No messages yet"}
        </p>
      </div>
    </div>
  );
};

export default ChatItem;
