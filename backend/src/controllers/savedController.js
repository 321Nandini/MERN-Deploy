// import SavedPost from "../models/SavedPostModel.js";

// // Save a post (payload should include postId, title, body, image, author)
// export const savePost = async (req, res) => {
//   try {
//     const { postId, title, body, image, author } = req.body;
//     if (!postId) {
//       return res.status(400).json({ message: "postId required" });
//     }

//     // Upsert to avoid duplicates
//     const saved = await SavedPost.findOneAndUpdate(
//       { postId },
//       { $set: { title, body, image, author, savedAt: new Date() } },
//       { upsert: true, new: true, setDefaultsOnInsert: true }
//     );

//     return res.status(201).json(saved);
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

// // Get all saved posts
// export const getSaved = async (req, res) => {
//   try {
//     const saved = await SavedPost.find().sort({ savedAt: -1 });
//     return res.json(saved);
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };

// // Unsave / remove by postId
// export const unsavePost = async (req, res) => {
//   try {
//     const { postId } = req.params;
//     if (!postId) {
//       return res.status(400).json({ message: "postId required" });
//     }

//     const result = await SavedPost.findOneAndDelete({ postId });
//     if (!result) {
//       return res.status(404).json({ message: "Saved post not found" });
//     }

//     return res.json({ message: "Removed" });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// };


import SavedPost from "../models/SavedPostModel.js";

// ✅ Save or update a post for logged-in user
export const savePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const { postId, title, body, image, author } = req.body;

    if (!postId) {
      return res.status(400).json({ message: "postId required" });
    }

    const saved = await SavedPost.findOneAndUpdate(
      { user: userId, postId },
      {
        $set: {
          title,
          body,
          image,
          author,
          savedAt: new Date(),
        },
      },
      { upsert: true, new: true }
    );

    res.status(201).json(saved);
  } catch (err) {
    console.error("SAVE POST ERROR ❌", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get saved posts for logged-in user
export const getSaved = async (req, res) => {
  try {
    const userId = req.user._id;

    const saved = await SavedPost.find({ user: userId }).sort({
      savedAt: -1,
    });

    res.json(saved);
  } catch (err) {
    console.error("GET SAVED POSTS ERROR ❌", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Unsave post (only for logged-in user)
export const unsavePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const { postId } = req.params;

    const result = await SavedPost.findOneAndDelete({
      user: userId,
      postId,
    });

    if (!result) {
      return res.status(404).json({ message: "Saved post not found" });
    }

    res.json({ message: "Removed" });
  } catch (err) {
    console.error("UNSAVE POST ERROR ❌", err);
    res.status(500).json({ message: "Server error" });
  }
};

