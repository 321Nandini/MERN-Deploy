import mongoose from "mongoose";


const chatSchema = new mongoose.Schema(
  {
    isGroup: { type: Boolean, default: false },
    groupName: String,
    groupAvatar: String,
    participants: [
      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    ],
    lastMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
    },
  },
  { timestamps: true }
);

// module.exports = mongoose.model("Chat", chatSchema);
export default mongoose.model("Chat", chatSchema);
