import mongoose from "mongoose";


const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: false },
    body: { type: String, required: true },
    author: {
      id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
      name: { type: String, required: false },
      handle: { type: String, required: false },
      avatar: { type: String, required: false },
    },
    image: { type: String, required: false },
    tags: [{ type: String }],
    likes: { type: Number, default: 0 },
    comments: { type: Number, default: 0 },
    commentsList: [
      {
        id: { type: String },
        text: { type: String },
        author: { type: String },
        createdAt: { type: Date },
      },
    ],
  },
  { timestamps: true }
);

// module.exports = mongoose.model("Post", PostSchema);
export default mongoose.model("Post", PostSchema);

