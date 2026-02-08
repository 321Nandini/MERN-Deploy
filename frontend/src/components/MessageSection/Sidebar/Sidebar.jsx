import React, { useEffect, useState } from "react";
import ChatItem from "./ChatItem";
import {
  fetchUserChats,
  createChat,
  createGroup,
} from "../../../services/chatApi";
import { socket } from "../../../services/socket";
import AddGroupButton from "../Group/AddGroupButton";
import GroupPopup from "../Group/GroupPopup";
import NewChatPopup from "../chat/NewChatPopup";
import CreateChatChoicePopup from "../chat/CreateChatChoicePopup";
import { useAuth } from "../../../contexts/AuthContext";

const Sidebar = ({ onSelectChat, onlineUsers = [] }) => {
  const { user } = useAuth();
  const [chats, setChats] = useState([]);
  const [showNewChat, setShowNewChat] = useState(false);
  const [showGroupPopup, setShowGroupPopup] = useState(false);
  const [showChoice, setShowChoice] = useState(false);

  // ✅ LOAD CHATS
  useEffect(() => {
    if (!user?._id) {
      console.log("No user ID available");
      return;
    }

    async function loadChats() {
      try {
        console.log("Fetching chats for user:", user._id);
        const data = await fetchUserChats(user._id);
        console.log("Chats loaded 👉", data);
        setChats(data || []);
      } catch (err) {
        console.error("Failed to load chats:", err.message);
        setChats([]);
      }
    }

    loadChats();
  }, [user]);

  // Listen for incoming messages and update sidebar lastMessage
  useEffect(() => {
    const handleIncoming = (msg) => {
      console.log("[sidebar] newMessage received:", msg);
      if (!msg) return;

      const chatId = msg.chat?._id || msg.chat || msg.chatId;
      if (!chatId) return;

      setChats((prev) => {
        // find by strict equality or string match
        const idx = prev.findIndex(
          (c) => c._id === chatId || String(c._id) === String(chatId),
        );

        if (idx === -1) {
          // unknown chat — prepend a minimal chat entry
          // ensure `participants` contains objects so Sidebar can render the chat
          const otherId = msg.sender?._id || msg.sender;
          const newChat = {
            _id: typeof chatId === "object" ? chatId._id || chatId : chatId,
            isGroup: false,
            participants: [
              { _id: user._id, username: user.username },
              { _id: otherId },
            ],
            lastMessage: msg,
            updatedAt: msg.createdAt || new Date().toISOString(),
          };
          return [newChat, ...prev];
        }

        const existing = prev[idx];
        const updated = {
          ...existing,
          lastMessage: msg,
          updatedAt: msg.createdAt || new Date().toISOString(),
        };

        // move updated chat to front
        const rest = prev.filter((_, i) => i !== idx);
        return [updated, ...rest];
      });
    };

    socket.on("newMessage", handleIncoming);

    const handleLocal = (e) => handleIncoming(e.detail);
    window.addEventListener("localNewMessage", handleLocal);

    return () => {
      socket.off("newMessage", handleIncoming);
      window.removeEventListener("localNewMessage", handleLocal);
    };
  }, []);

  const handleStartChat = async (selectedUser) => {
    console.log("Selected user:", selectedUser);

    try {
      const chat = await createChat(user._id, selectedUser._id);
      console.log("Chat created:", chat);

      setChats((prev) => {
        const exists = prev.find((c) => c._id === chat._id);
        return exists ? prev : [chat, ...prev];
      });

      onSelectChat(chat);
    } catch (err) {
      console.error("Failed to create chat:", err.message);
    }
  };

  const handleCreateGroup = async ({ name, members }) => {
    try {
      const groupChat = await createGroup(name, members);
      setChats((prev) => [groupChat, ...prev]);
      onSelectChat(groupChat);
    } catch (err) {
      console.error("Failed to create group:", err.message);
    }
  };

  return (
    <div className="sidebar">
      <div className="people">
        {chats.map((chat) => {
          if (!Array.isArray(chat.participants)) return null;

          let title = "";
          let avatar = "";
          let isOnline = false;

          if (chat.isGroup) {
            title = chat.groupName || "Group";
            avatar = chat.groupAvatar || "/group-default.png";
          } else {
            const otherUser = chat.participants.find(
              (u) => (u._id || u.id) !== user._id,
            );

            if (!otherUser) return null;

            title = otherUser.username;
            avatar = otherUser.avatar;
            isOnline = onlineUsers.includes(otherUser._id);
          }

          return (
            <ChatItem
              key={chat._id}
              chat={chat}
              title={title}
              avatar={avatar}
              isOnline={isOnline}
              lastMsg={
                typeof chat.lastMessage === "object"
                  ? chat.lastMessage?.text
                  : ""
              }
              onClick={() => onSelectChat(chat)}
            />
          );
        })}
      </div>

      <AddGroupButton onClick={() => setShowChoice(true)} />

      <GroupPopup
        isOpen={showGroupPopup}
        onClose={() => setShowGroupPopup(false)}
        onCreate={handleCreateGroup}
      />
      <NewChatPopup
        isOpen={showNewChat}
        onClose={() => setShowNewChat(false)}
        onSelectUser={handleStartChat}
      />
      <CreateChatChoicePopup
        isOpen={showChoice}
        onClose={() => setShowChoice(false)}
        onOneToOne={() => {
          setShowChoice(false);
          setShowNewChat(true);
        }}
        onGroup={() => {
          setShowChoice(false);
          setShowGroupPopup(true);
        }}
      />
    </div>
  );
};

export default Sidebar;
