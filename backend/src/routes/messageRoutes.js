import express from "express";
import * as messageController from "../controllers/messageController.js";
import Message from "../models/Message.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

// ✅ Send message (PROTECTED)
router.post("/", protectRoute, messageController.sendMessage);

// ✅ Get messages of a chat (PROTECTED)
router.get("/:chatId", protectRoute, async (req, res) => {
  try {
    const { chatId } = req.params;

    if (!chatId) {
      return res.status(400).json({ error: "Chat ID required" });
    }

    const messages = await Message.find({ chat: chatId })
      .populate("sender", "username avatar")
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
