import Message from "../models/Message.js";
import Chat from "../models/Chat.js";

export const sendMessage = async (req, res) => {
  try {
    const { chatId, text, type = "text", audio } = req.body;

    // 🔒 Basic validation
    if (!chatId) {
      return res.status(400).json({ error: "chatId is required" });
    }

    if (type === "text" && (!text || !text.trim())) {
      return res.status(400).json({ error: "Text message cannot be empty" });
    }

    if (type === "audio" && !audio) {
      return res.status(400).json({ error: "Audio data required" });
    }

    // 🔐 Ensure user belongs to chat
    const chat = await Chat.findById(chatId);
    if (!chat) {
      return res.status(404).json({ error: "Chat not found" });
    }

    if (!chat.participants.includes(req.user._id)) {
      return res.status(403).json({ error: "Not a participant of this chat" });
    }

    // 🧾 Create message
    const message = await Message.create({
      chat: chatId,
      sender: req.user._id,
      type,
      text: type === "text" ? text : undefined,
      audio: type === "audio" ? audio : undefined,
      status: "sent",
    });

    // 🔄 Populate sender
    const populatedMessage = await Message.findById(message._id)
      .populate("sender", "username avatar");

    // 🧠 Update lastMessage in chat
    await Chat.findByIdAndUpdate(chatId, {
      lastMessage: message._id,
    });

    res.status(201).json(populatedMessage);
  } catch (err) {
    console.error("SEND MESSAGE ERROR ❌", err);
    res.status(500).json({ error: err.message });
  }
};
