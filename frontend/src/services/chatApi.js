// const API_BASE =
//   import.meta.env.VITE_API_BASE || "http://localhost:5000";

//   import { CURRENT_USER_ID } from "../utils/currentUser";

// export const fetchUserChats = async (userId) => {
//   if (!userId) throw new Error("User ID required");
//   const res = await fetch(
//     `${API_BASE}/api/chats/${userId}`
//   );
//   if (!res.ok) throw new Error("Failed to load chats");
//   return res.json();
// };

// export const fetchMessages = async (chatId) => {
//   const res = await fetch(`${API_BASE}/api/messages/${chatId}`);
//   if (!res.ok) throw new Error("Failed to load messages");
//   return res.json();
// };

// export const sendMessage = async (data) => {
//   const res = await fetch(`${API_BASE}/api/messages`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data),
//   });
//   if (!res.ok) throw new Error("Failed to send message in chat");
//   return res.json();
// };

// export const createChat = async (senderId, receiverId) => {
//   const res = await fetch(`${API_BASE}/api/chats`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ senderId, receiverId }),
//   });
//   if (!res.ok) throw new Error("Failed to create chat");
//   return res.json();
// };

const API_BASE ="http://localhost:5000/api"||"https://app.superx.blog/api";

export const fetchUserChats = async (userId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/chats`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    console.error("Failed to fetch chats:", res.status, await res.text());
    throw new Error("Failed to fetch chats");
  }

  return res.json();
};

export const fetchMessages = async (chatId) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/messages/${chatId}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error("Failed to load messages");

  return res.json();
};

export const createChat = async (userId1, userId2) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/chats`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ receiverId: userId2 }),
  });

  if (!res.ok) throw new Error("Failed to create chat");
  return res.json();
};

export const createGroup = async (name, members) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API_BASE}/chats/group`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, members }),
  });

  if (!res.ok) throw new Error("Failed to create group");
  return res.json();
};
