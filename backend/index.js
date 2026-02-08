// import dotenv from "dotenv";
// dotenv.config();

// import express from "express";
// import http from "http";
// import cors from "cors";
// import { Server } from "socket.io";

// import connectDB from "./src/config/db.js";
// import authRoutes from "./src/routes/authRoutes.js";
// import postRoutes from "./src/routes/PostRoutes.js";
// import savedRoutes from "./src/routes/SavedRoutes.js";
// import chatRoutes from "./src/routes/chatRoutes.js";
// import userRoutes from "./src/routes/UserRoutes.js";
// import messageRoutes from "./src/routes/messageRoutes.js";

// const app = express();
// const server = http.createServer(app);

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use("./api/auth", authRoutes);

// // DB
// connectDB();

// const io = new Server(server, {
//   cors: {
//     origin: "http://localhost:5173",
//     methods: ["GET", "POST"],
//   },
// });
// app.post("/debug", (req, res) => {
//   console.log("DEBUG BODY 👉", req.body);
//   res.json(req.body);
// });

// // Test route
// app.get("/", (req, res) => {
//   res.json({ message: "Backend running 🚀" });
// });

// // Auth test route
// app.get("/api/test", (req, res) => {
//   res.json({
//     message: "API is working!",
//     timestamp: new Date().toISOString(),
//     endpoints: {
//       auth: "/api/auth",
//       posts: "/api/posts",
//       chats: "/api/chats",
//       users: "/api/users",
//       messages: "/api/messages",
//       saved: "/api/saved",
//     },
//   });
// });

// // API routes
// app.use("/api/auth", authRoutes);
// app.use("/api/posts", postRoutes);
// app.use("/api/saved", savedRoutes);
// app.use("/api/chats", chatRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/messages", messageRoutes);

// // Socket
// io.on("connection", (socket) => {
//   console.log("User connected:", socket.id);

//   socket.on("joinChat", (chatId) => socket.join(chatId));
//   socket.on("sendMessage", (msg) => {
//     // support multiple shapes: { chatId }, { chat }, or populated { chat: { _id } }
//     const room = msg.chatId || msg.chat || (msg.chat && msg.chat._id);
//     if (!room) return;
//     // Log for debugging
//     console.log(
//       "[socket] sendMessage received for room:",
//       room,
//       "payload:",
//       msg,
//     );
//     // emit to entire room (including sender) so sidebar + sender update reliably
//     io.to(room).emit("newMessage", msg);
//   });

//   socket.on("typing", ({ chatId, username }) =>
//     socket.to(chatId).emit("typing", username),
//   );

//   socket.on("stopTyping", (chatId) => socket.to(chatId).emit("stopTyping"));
// });

// const PORT = process.env.PORT;
// server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


import dotenv from "dotenv";
dotenv.config();

import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

import connectDB from "./src/config/db.js";

import authRoutes from "./src/routes/authRoutes.js";
import postRoutes from "./src/routes/PostRoutes.js";
import savedRoutes from "./src/routes/SavedRoutes.js";
import chatRoutes from "./src/routes/chatRoutes.js";
import userRoutes from "./src/routes/UserRoutes.js";
import messageRoutes from "./src/routes/messageRoutes.js";

const app = express();
const server = http.createServer(app);

/* =========================
   ✅ CORS (VERY IMPORTANT)
   ========================= */
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://app.superx.blog",
    ],
    credentials: true,
  })
);

/* =========================
   BODY PARSER
   ========================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   DB
   ========================= */
connectDB();

/* =========================
   ROUTES
   ========================= */
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/saved", savedRoutes);
app.use("/api/chats", chatRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);

/* =========================
   TEST ROUTES
   ========================= */
app.get("/", (req, res) => {
  res.json({ message: "Backend running 🚀" });
});

app.get("/api/test", (req, res) => {
  res.json({
    message: "API is working!",
    time: new Date().toISOString(),
  });
});

/* =========================
   SOCKET.IO
   ========================= */
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://app.superx.blog",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);

  socket.on("joinChat", (chatId) => socket.join(chatId));

  socket.on("sendMessage", (msg) => {
    const room = msg.chatId || msg.chat || msg.chat?._id;
    if (!room) return;

    io.to(room).emit("newMessage", msg);
  });

  socket.on("typing", ({ chatId, username }) => {
    socket.to(chatId).emit("typing", username);
  });

  socket.on("stopTyping", (chatId) => {
    socket.to(chatId).emit("stopTyping");
  });
});

/* =========================
   SERVER
   ========================= */
const PORT = process.env.PORT || 5000;
server.listen(PORT, () =>
  console.log(`🚀 Server running on port ${PORT}`)
);
