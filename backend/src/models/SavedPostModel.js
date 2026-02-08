import mongoose from "mongoose";


const SavedPostSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    postId: { type: String, required: true, index: true, unique: true },
    title: { type: String, required: false },
    body: { type: String, required: false },
    image: { type: String, required: false },
    author: { type: Object, required: false },
    savedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);
SavedPostSchema.index({ user: 1, postId: 1 }, { unique: true });
// module.exports = mongoose.model('SavedPost', SavedPostSchema);
export default mongoose.model('SavedPost', SavedPostSchema);