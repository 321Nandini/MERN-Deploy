// import mongoose from "mongoose";
// import express from "express";
// import Chat from "../models/Chat.js";
// import * as chatController from "../controllers/chatController.js";

// const router = express.Router();

// /**
//  * Create or get 1–1 chat
//  */
// router.post("/", chatController.createChat);

// /**
//  * Get chats for sidebar
//  */
// router.get("/:userId", async (req, res) => {
//   try {
//     const chats = await Chat.find({
//       participants: req.params.userId,
//     })
//       .populate("participants", "username avatar")
//       .populate({
//         path: "lastMessage",
//         populate: { path: "sender", select: "username" },
//       })
//       .sort({ updatedAt: -1 });

//     res.json(chats);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// /**
//  * Create group chat
//  */
// router.post("/group", async (req, res) => {
//   try {
//     const { name, members } = req.body;

//     const chat = await Chat.create({
//       isGroup: true,
//       groupName: name,
//       participants: members,
//     });

//     res.status(201).json(chat);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// export default router;

import express from "express";
import Chat from "../models/Chat.js";
import * as chatController from "../controllers/chatController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

/**
 * ✅ Create or get 1–1 chat (PROTECTED)
 * body: { receiverId }
 */
router.post("/", protectRoute, chatController.createChat);

/**
 * ✅ Get chats for logged-in user sidebar (PROTECTED)
 */
router.get("/", protectRoute, chatController.getUserChats);
router.get("/:userId", async (req, res) => {
  try {
    const chats = await Chat.find({
      participants: req.params.userId,
    })
      .populate("participants", "username avatar")
      .populate({
        path: "lastMessage",
        populate: { path: "sender", select: "username avatar" },
      })
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
/**
 * ✅ Create group chat (PROTECTED)
 */
router.post("/group", protectRoute, chatController.createGroupChat);

export default router;
