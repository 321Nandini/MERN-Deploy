import { useEffect, useState } from "react";
import Messages from "./Messages";
import ChatFooter from "./ChatFooter";
import { fetchMessages } from "../../../services/chatApi";
import { sendMessage } from "../../../services/messageApi";
import ChatHeader from "./ChatHeader";
import { socket } from "../../../services/socket";
import { useAuth } from "../../../contexts/AuthContext";

const ChatArea = ({ chat, onlineUsers = [] }) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [typingUser, setTypingUser] = useState("");

  // ✅ guard
  if (!chat || !chat._id) {
    return (
      <div className="chat-area">
        <p style={{ padding: "20px" }}>Select a chat to start messaging</p>
      </div>
    );
  }

  useEffect(() => {
    async function loadMessages() {
      const data = await fetchMessages(chat._id);
      setMessages(data);
    }
    loadMessages();
  }, [chat]);

  const handleSend = async (text) => {
    const newMsg = await sendMessage({
      chatId: chat._id,
      sender: user._id,
      text,
    });

    setMessages((prev) => [...prev, newMsg]);
  };

  const handleNewMessage = (msg) => {
    setMessages((prev) => [...prev, msg]);
  };

  useEffect(() => {
    if (!chat) return;

    socket.emit("joinChat", chat._id);

    socket.on("newMessage", (msg) => {
      console.log("[chatArea] newMessage:", msg);
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("newMessage");
  }, [chat]);

  useEffect(() => {
    socket.on("typing", (username) => setTypingUser(username));
    socket.on("stopTyping", () => setTypingUser(""));

    return () => {
      socket.off("typing");
      socket.off("stopTyping");
    };
  }, []);

  return (
    <div className="chat-area active">
      <ChatHeader chat={chat} onlineUsers={onlineUsers} />
      <Messages messages={messages} />
      <ChatFooter chatId={chat._id} onNewMessage={handleNewMessage} />
    </div>
  );
};

export default ChatArea;
