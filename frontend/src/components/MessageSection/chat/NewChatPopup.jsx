import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"||"https://app.superx.blog/api";

const NewChatPopup = ({ isOpen, onClose, onSelectUser }) => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!isOpen || !user?._id) {
    console.log("Popup closed or user missing", user);
    return;
  }

    async function loadUsers() {
      try {
        console.log("Attempting to load users");
        const token = localStorage.getItem("token");

        const res = await fetch(`${API_BASE}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
         console.log(res);
         
        if (!res.ok) {
          const text = await res.text();
          throw new Error(text);
        }

        const data = await res.json();
        console.log(data);
        
        // remove self
        setUsers(data.filter(u => u._id !== user._id));
        
        
      } catch (err) {
        console.error("Load users error:", err);
      }
    }

    loadUsers();
  }, [isOpen, user]);

  if (!isOpen) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-box">
        <h3>Start new chat</h3>

        <div className="user-list">
          {users.length === 0 && (
            <p style={{ opacity: 0.6 }}>No users found</p>
          )}
          <div className="member-list">
          {users.map(u => (
            <div
              key={u._id}
              className="user-row"
              onClick={() => {
                onSelectUser(u);
                onClose();
              }}
            >
              <img
                src={u.avatar || "/p1.jpg"}
                alt=""
                width={25}
                height={25}
              />
              <span>{u.username}</span>
            </div>
          ))}
          </div>
        </div>

        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export default NewChatPopup;
