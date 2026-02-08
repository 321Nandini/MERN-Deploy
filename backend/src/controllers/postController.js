import Post from "../models/PostModel.js";
import SavedPost from "../models/SavedPostModel.js";

/* =========================
   NORMALIZE POST (NO req)
   ========================= */
function normalize(postDoc) {
  if (!postDoc) return null;

  const p = postDoc.toObject ? postDoc.toObject() : postDoc;

  return {
    id: p._id.toString(),
    title: p.title || "",
    body: p.body || "",
    image: p.image || null,
    createdAt: p.createdAt?.toISOString(),
    likes: p.likes || 0,
    comments: Array.isArray(p.commentsList) ? p.commentsList.length : 0,
    commentsList: p.commentsList || [],
    saved: false,
    author: p.author && typeof p.author === "object" ? p.author : null,
  };
}


/* =========================
   CREATE POST (JWT USER)
   ========================= */
export const createPost = async (req, res) => {
  try {
    const { title, body, image } = req.body;

    if (!body || !body.trim()) {
      return res.status(400).json({ message: "Post body is required" });
    }

    const post = new Post({
      title,
      body,
      image,
      author: {
        id: req.user._id,
        name: req.user.username,
        handle: req.user.username, // ✅ REQUIRED
        avatar: req.user.avatar || "",
      },
      likes: 0,
      comments: 0,
      commentsList: [],
    });

    await post.save();
    console.log("post saved :->",post._id);
    
    return res.status(201).json(normalize(post));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};


/* =========================
   GET ALL POSTS
   ========================= */
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });

    const saved = await SavedPost.find({}, { postId: 1 });
    const savedSet = new Set(saved.map(s => s.postId.toString()));

    const normalized = posts.map(p => {
      const n = normalize(p);
      if (savedSet.has(n.id)) n.saved = true;
      return n;
    });

    return res.json(normalized);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   GET POST BY ID
   ========================= */
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post)
      return res.status(404).json({ message: "Post not found" });

    const n = normalize(post);
    const saved = await SavedPost.findOne({ postId: n.id });
    if (saved) n.saved = true;

    return res.json(n);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   LIKE POST
   ========================= */
export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post)
      return res.status(404).json({ message: "Post not found" });

    post.likes += 1;
    await post.save();

    return res.json(normalize(post));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   ADD COMMENT (JWT USER)
   ========================= */
export const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post)
      return res.status(404).json({ message: "Post not found" });

    const { text } = req.body;
    if (!text || !text.trim())
      return res.status(400).json({ message: "Comment text required" });

    const comment = {
      id: Date.now().toString(),
      text: text.trim(),
      author: req.user.username, // ✅ STRING ONLY
      createdAt: new Date(),
    };

    post.commentsList.push(comment);
    post.comments = post.commentsList.length;

    await post.save();
    return res.json(normalize(post));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

