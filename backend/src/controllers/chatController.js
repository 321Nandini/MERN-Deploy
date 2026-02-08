// import Chat from "../models/Chat.js";

// function normalizeChat(chatDoc, currentUserId) {
//   const c = chatDoc.toObject();

//   const otherUser = c.participants.find(
//     p => p._id.toString() !== currentUserId
//   );

//   return {
//     id: c._id.toString(),
//     isGroup: c.isGroup,
//     name: c.isGroup ? c.groupName : otherUser.username,
//     avatar: c.isGroup ? c.groupAvatar : otherUser.avatar,
//     lastMessage: c.lastMessage?.text || "",
//     updatedAt: c.updatedAt,
//   };
// }

// export const createChat = async (req, res) => {
//   try {
//     const { userId1, userId2 } = req.body;

//     let chat = await Chat.findOne({
//       isGroup: false,
//       participants: { $all: [userId1, userId2] },
//     })
//       .populate("participants", "username avatar")
//       .populate("lastMessage");

//     if (!chat) {
//       chat = await Chat.create({
//         isGroup: false,
//         participants: [userId1, userId2],
//       });

//       chat = await chat.populate("participants", "username avatar");
//     }

//     res.json(chat);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// export const createGroupChat = async (req, res) => {
//   try {
//     const { name, members } = req.body;

//     if (!name || members.length < 2) {
//       return res.status(400).json({ message: "Invalid group data" });
//     }

//     const chat = await Chat.create({
//       isGroup: true,
//       groupName: name,
//       participants: members,
//       admin: members[0], // creator
//     });

//     res.status(201).json(chat);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };


import Chat from "../models/Chat.js";

/**
 * Create or get 1–1 chat
 */
export const createChat = async (req, res) => {
  try {
    const senderId = req.user._id;
    const { receiverId } = req.body;

    if (!receiverId) {
      return res.status(400).json({ error: "receiverId is required" });
    }

    let chat = await Chat.findOne({
      isGroup: false,
      participants: { $all: [senderId, receiverId] },
    })
      .populate("participants", "username avatar")
      .populate({
        path: "lastMessage",
        populate: { path: "sender", select: "username avatar" },
      });

    if (!chat) {
      chat = await Chat.create({
        isGroup: false,
        participants: [senderId, receiverId],
      });

      chat = await chat.populate("participants", "username avatar");
    }

    res.json(chat);
  } catch (err) {
    console.error("CREATE CHAT ERROR ❌", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all chats for logged-in user
 */
export const getUserChats = async (req, res) => {
  try {
    const userId = req.user._id;

    const chats = await Chat.find({
      participants: userId,
    })
      .populate("participants", "username avatar")
      .populate({
        path: "lastMessage",
        populate: { path: "sender", select: "username avatar" },
      })
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (err) {
    console.error("GET CHATS ERROR ❌", err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * Create group chat
 */
export const createGroupChat = async (req, res) => {
  try {
    const { name, members } = req.body;
    const creator = req.user._id;

    if (!name || !members || members.length < 2) {
      return res.status(400).json({ error: "Invalid group data" });
    }

    // Ensure creator is included
    const participants = Array.from(new Set([...members, creator]));

    const chat = await Chat.create({
      isGroup: true,
      groupName: name,
      participants,
      admin: creator,
    });

    res.status(201).json(chat);
  } catch (err) {
    console.error("CREATE GROUP CHAT ERROR ❌", err);
    res.status(500).json({ error: err.message });
  }
};
