import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
      required: true,
    },

    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    
     type: {
      type: String,
      enum: ["text", "audio"],
      default: "text",
    },

    text: {
      type: String,
      trim: true,
    },

     audio: {
      data: String, // base64
      contentType: String,
    },

    status: {
  type: String,
  enum: ["sent", "delivered", "seen"],
  default: "sent",
},
  },
  { timestamps: true }
);

// module.exports = mongoose.model("Message", messageSchema);
export default mongoose.model("Message", messageSchema);
