import { useAuth } from "../../../contexts/AuthContext";

const ChatHeader = ({ chat, onlineUsers = [] }) => {
  const { user } = useAuth();
  const CURRENT_USER_ID = user?._id;
  
  // 🛡 Guard
  if (!chat || !chat.participants) {
    return null;
  }

  /* =========================
     1–1 CHAT HEADER
     ========================= */
  if (!chat.isGroup) {
    const otherUser = chat.participants.find(
      u => u._id !== CURRENT_USER_ID
    );

    const isOnline = onlineUsers?.includes(otherUser?._id);

    return (
      <div className="chat-header">
        <div className={`user ${isOnline ? "online" : ""}`}>
          <img
            src={otherUser?.avatar || "/p1.jpg"}
            alt={otherUser?.username}
          />
          <div>
            <h3>{otherUser?.username}</h3>
            <p>{isOnline ? "Online" : "Offline"}</p>
          </div>
        </div>

        {/* ✅ ACTIONS */}
        <div className="actions">
          <i className="fa-solid fa-video"></i>
          <i className="fa-solid fa-phone"></i>
          <i className="fa-solid fa-ellipsis-vertical"></i>
        </div>
      </div>
    );
  }

  /* =========================
     GROUP CHAT HEADER
     ========================= */
  const members = chat.participants
    .filter(u => u._id !== CURRENT_USER_ID)
    .map(u => u.username)
    .join(", ");

  return (
    <div className="chat-header">
      <div className="user">
        <img
          src={chat.groupAvatar || "/group-default.png"}
          alt={chat.groupName}
        />
        <div>
          <h3>{chat.groupName}</h3>
          <p>{members}</p>
        </div>
      </div>

      {/* ✅ ACTIONS */}
      <div className="actions">
        <i className="fa-solid fa-user-plus" title="Add member"></i>
        <i className="fa-solid fa-ellipsis-vertical"></i>
      </div>
    </div>
  );
};

export default ChatHeader;
