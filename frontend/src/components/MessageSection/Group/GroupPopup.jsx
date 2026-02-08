import React, { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";

const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"||"https://app.superx.blog/api";

const GroupPopup = ({ isOpen, onClose, onCreate }) => {
  const { user } = useAuth(); // ✅ real logged-in user
  const [groupName, setGroupName] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);

  // ✅ Load users when popup opens
  useEffect(() => {
    if (!isOpen || !user?._id) return;

    async function fetchUsers() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch(`${API_BASE}/users`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(res);
        

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();

        // ❌ exclude current user
        setUsers(data.filter(u => u._id !== user._id));
      } catch (err) {
        console.error("Group users fetch error:", err);
      }
    }

    fetchUsers();
  }, [isOpen, user]);

  function toggleMember(userId) {
    setSelectedMembers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  }

  function handleCreate() {
    if (!groupName.trim()) return alert("Enter group name");
    if (selectedMembers.length === 0)
      return alert("Select at least 1 member");

    onCreate({
      name: groupName,
      members: [user._id, ...selectedMembers], // ✅ real user id
    });

    setGroupName("");
    setSelectedMembers([]);
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="popup-overlay" style={{ display: "flex" }}>
      <div className="popup-box">
        <div className="step active">
          <h3>Create Group</h3>

          <input
            type="text"
            placeholder="Group Name"
            value={groupName}
            onChange={e => setGroupName(e.target.value)}
          />

          {/* 👇 MEMBER LIST */}
          <div className="member-list">
            {users.map(user => (
              <label key={user._id}>
                <input
                  type="checkbox"
                  checked={selectedMembers.includes(user._id)}
                  onChange={() => toggleMember(user._id)}
                />
                <img
                  src={user.avatar || "/p1.jpg"}
                  alt=""
                  className="member-photo"
                />
                <span>{user.username}</span>
              </label>
            ))}
          </div>

          <div className="popup-actions">
            <button className="cancel" onClick={onClose}>
              Cancel
            </button>
            <button className="create" onClick={handleCreate}>
              Create
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupPopup;
