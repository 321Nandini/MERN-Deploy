
// // import Sidebar from "../components/MessageSection/Sidebar/Sidebar.jsx";
// // import ChatArea from "../components/MessageSection/chat/ChatArea.jsx";
// // import React, { useState } from "react";
// // // import "../styles/chat.css";
// // import { chats as chatData } from "../data/chats";
// // const ChatPage = () => {
// //     console.log("CHAT PAGE RENDERED"); 
// //   const [activeChat, setActiveChat] = useState("Khushi");
// //   const [chats, setChats] = useState(chatData);
  
   
// //   console.log("ACTIVE CHAT:", activeChat);
// // console.log("ALL CHATS:", chats);
// //   const createGroup = ({ name }) => {
// //     setChats(prev => ({
// //       ...prev,
// //       [name]: [
// //         { sender: "system", text: `Welcome to ${name} 🎉` },
// //         { sender: "sent", text: "Hi everyone 👋" }
// //       ]
// //     }));
// //     setActiveChat(name);
// //   };

// //   return (
// //     <div className="chat-page">
// //       <div className="app">
// //         <Sidebar chats={chats} onSelectChat={setActiveChat}  name={name} />
// //         <ChatArea chatName={activeChat} messages={chats[activeChat]||[]} setChats={setChats} />
       
// //       </div>

      
// //     </div>
// //   );
// // };

// // export default ChatPage;
// import { useState } from "react";
// import Sidebar from "../components/MessageSection/Sidebar/Sidebar";
// import ChatArea from "../components/MessageSection/chat/ChatArea";
// import { useAuth } from "../contexts/AuthContext";


// const ChatPage = () => {
//   const { user } = useAuth();
//   const CURRENT_USER_ID = user._id;
//   const [activeChat, setActiveChat] = useState(CURRENT_USER_ID);

// const [onlineUsers, setOnlineUsers] = useState([]);

//   const handleSelectChat = chat => {
//   console.log("Chat selected in ChatPage 👉", chat);
//   setActiveChat(chat);
//   setOnlineUsers(users);
// };

//   return (
//     <div className="chat-page">
//       <div className="app">
//       <Sidebar onSelectChat={handleSelectChat} />
//       <ChatArea chat={activeChat} onlineUsers={onlineUsers}/>
//       {/* <div style={{ color: "red", padding: "10px" }}>
//   Active Chat: {activeChat ? "YES" : "NO"}
// </div> */}
//       </div>
//     </div>
//   );
// };

// export default ChatPage;

import { useState, useEffect } from "react";
import Sidebar from "../components/MessageSection/Sidebar/Sidebar";
import ChatArea from "../components/MessageSection/chat/ChatArea";
import { useAuth } from "../contexts/AuthContext";
import { socket } from "../services/socket";

const ChatPage = () => {
  const { user } = useAuth();

  // ⛔ Auth not ready yet
  if (!user) {
    return <div>Loading chat...</div>;
  }

  const CURRENT_USER_ID = user._id;

  // ✅ activeChat is a CHAT OBJECT, not userId
  const [activeChat, setActiveChat] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  // ✅ Track online users from socket
  useEffect(() => {
    if (!user?._id) return;

    const sendOnline = () => socket.emit("userOnline", user._id);

    if (socket.connected) {
      sendOnline();
    } else {
      socket.once("connect", sendOnline);
    }

    const handleOnline = users => setOnlineUsers(users);
    socket.on("onlineUsers", handleOnline);

    return () => {
      socket.off("onlineUsers", handleOnline);
      socket.off("connect", sendOnline);
    };
  }, [user]);

  console.log("USER:", user);
console.log("ACTIVE CHAT:", activeChat);

  const handleSelectChat = chat => {
    console.log("Chat selected 👉", chat);
    setActiveChat(chat);
  };

  return (
    <div className="chat-page">
      <div className="app">
        <Sidebar onSelectChat={handleSelectChat} onlineUsers={onlineUsers} />
        
        {/* ✅ Guard rendering */}
        {activeChat ? (
          <ChatArea chat={activeChat} onlineUsers={onlineUsers} />
        ) : (
          <div style={{ padding: "20px", color: "#666" }}>
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
