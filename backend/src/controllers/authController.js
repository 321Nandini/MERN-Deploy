// import User from "../models/User.js";
// import admin from "firebase-admin";
// import jwt from "jsonwebtoken";

// // Generate JWT token
// const generateToken = (userId) => {
//   return jwt.sign({ userId }, process.env.JWT_SECRET || "your-secret-key", {
//     expiresIn: "30d",
//   });
// };

// // @desc    Register/Login user with Firebase
// // @route   POST /api/auth/firebase
// // @access  Public
// export const firebaseAuth = async (req, res) => {
//   try {
//     const { idToken } = req.body;

//     if (!idToken) {
//       return res.status(400).json({ message: "ID token is required" });
//     }

//     // Verify Firebase ID token
//     const decodedToken = await admin.auth().verifyIdToken(idToken);
//     const { uid, email, name, picture } = decodedToken;

//     // Check if user exists in database
//     let user = await User.findOne({ uid });

//     if (!user) {
//       // Create new user
//       user = await User.create({
//         uid,
//         email,
//         username: name || email.split("@")[0],
//         avatar: picture || null,
//       });
//     } else {
//       // Update user info if needed
//       user.email = email;
//       user.username = name || user.username;
//       user.avatar = picture || user.avatar;
//       await user.save();
//     }

//     // Generate JWT token for the session
//     const token = generateToken(user._id);

//     res.json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Firebase auth error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Authentication failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Login user with email and password
// // @route   POST /api/auth/login
// // @access  Public
// export const loginUser = async (req, res) => {
//   try {
//     const { idToken } = req.body;

//     if (!idToken) {
//       return res.status(400).json({ message: "Firebase ID token is required" });
//     }

//     // Verify Firebase ID token
//     const decodedToken = await admin.auth().verifyIdToken(idToken);
//     const { uid, email } = decodedToken;

//     // Find user in database
//     const user = await User.findOne({ uid });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Generate JWT token
//     const token = generateToken(user._id);

//     res.json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Login failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Register new user
// // @route   POST /api/auth/register
// // @access  Public
// export const registerUser = async (req, res) => {
//   try {
//     const { idToken, username } = req.body;

//     if (!idToken) {
//       return res.status(400).json({ message: "Firebase ID token is required" });
//     }

//     // Verify Firebase ID token
//     const decodedToken = await admin.auth().verifyIdToken(idToken);
//     const { uid, email, picture } = decodedToken;

//     // Check if user already exists
//     const existingUser = await User.findOne({
//       $or: [{ uid }, { email }],
//     });

//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Create new user
//     const user = await User.create({
//       uid,
//       email,
//       username: username || email.split("@")[0],
//       avatar: picture || null,
//     });

//     // Generate JWT token
//     const token = generateToken(user._id);

//     res.status(201).json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Registration error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Registration failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Get current user
// // @route   GET /api/auth/me
// // @access  Private
// export const getCurrentUser = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.userId).select("-__v");

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.json({
//       success: true,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Get current user error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };

// // @desc    Logout user
// // @route   POST /api/auth/logout
// // @access  Private
// export const logoutUser = async (req, res) => {
//   try {
//     // In a real app, you might want to blacklist the token
//     res.json({
//       success: true,
//       message: "Logged out successfully",
//     });
//   } catch (error) {
//     console.error("Logout error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Logout failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Update user profile
// // @route   PUT /api/auth/profile
// // @access  Private
// export const updateProfile = async (req, res) => {
//   try {
//     const { username, avatar } = req.body;

//     const user = await User.findById(req.user.userId);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     if (username) user.username = username;
//     if (avatar) user.avatar = avatar;

//     await user.save();

//     res.json({
//       success: true,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Update profile error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Profile update failed",
//       error: error.message,
//     });
//   }
// };

// import User from "../models/User.js";
// import admin from "../config/firebaseAdmin.js";
// import jwt from "jsonwebtoken";

// // Generate JWT token
// const generateToken = (userId) => {
//   return jwt.sign({ userId }, process.env.JWT_SECRET || "your-secret-key", {
//     expiresIn: "30d",
//   });
// };

// // @desc    Register/Login user with Firebase
// // @route   POST /api/auth/firebase
// // @access  Public
// export const firebaseAuth = async (req, res) => {
//   try {
//     console.log("Auth Body",req.body);

//     const { idToken } = req.body;

//     if (!idToken) {
//       return res.status(400).json({ message: "ID token is required" });
//     }

//     // Verify Firebase ID token
//     const decodedToken = await admin.auth().verifyIdToken(idToken);
//     const { uid, email, name, picture } = decodedToken;

//     // Check if user exists in database
//     let user = await User.findOne({ uid });

//     if (!user) {
//       // Create new user
//       user = await User.create({
//         uid,
//         email,
//         username: name || email.split("@")[0],
//         avatar: picture || null,
//       });
//     } else {
//       // Update user info if needed
//       user.email = email;
//       user.username = name || user.username;
//       user.avatar = picture || user.avatar;
//       await user.save();
//     }

//     // Generate JWT token for the session
//     const token = generateToken(user._id);

//     res.json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Firebase auth error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Authentication failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Login user with email and password
// // @route   POST /api/auth/login
// // @access  Public
// export const loginUser = async (req, res) => {
//   try {
//     const { idToken } = req.body;

//     if (!idToken) {
//       return res.status(400).json({ message: "Firebase ID token is required" });
//     }

//     // Verify Firebase ID token
//     const decodedToken = await admin.auth().verifyIdToken(idToken);
//     const { uid, email } = decodedToken;

//     // Find user in database
//     const user = await User.findOne({ uid });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Generate JWT token
//     const token = generateToken(user._id);

//     res.json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Login failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Register new user
// // @route   POST /api/auth/register
// // @access  Public
// export const registerUser = async (req, res) => {
//   try {
//     const { idToken, username } = req.body;

//     if (!idToken) {
//       return res.status(400).json({ message: "Firebase ID token is required" });
//     }

//     // Verify Firebase ID token
//     const decodedToken = await admin.auth().verifyIdToken(idToken);
//     const { uid, email, picture } = decodedToken;

//     // Check if user already exists
//     const existingUser = await User.findOne({
//       $or: [{ uid }, { email }],
//     });

//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Create new user
//     const user = await User.create({
//       uid,
//       email,
//       username: username || email.split("@")[0],
//       avatar: picture || null,
//     });

//     // Generate JWT token
//     const token = generateToken(user._id);

//     res.status(201).json({
//       success: true,
//       token,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Registration error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Registration failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Get current user
// // @route   GET /api/auth/me
// // @access  Private
// export const getCurrentUser = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.userId).select("-__v");

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.json({
//       success: true,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Get current user error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Server error",
//       error: error.message,
//     });
//   }
// };

// // @desc    Logout user
// // @route   POST /api/auth/logout
// // @access  Private
// export const logoutUser = async (req, res) => {
//   try {
//     // In a real app, you might want to blacklist the token
//     res.json({
//       success: true,
//       message: "Logged out successfully",
//     });
//   } catch (error) {
//     console.error("Logout error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Logout failed",
//       error: error.message,
//     });
//   }
// };

// // @desc    Update user profile
// // @route   PUT /api/auth/profile
// // @access  Private
// export const updateProfile = async (req, res) => {
//   try {
//     const { username, avatar } = req.body;

//     const user = await User.findById(req.user.userId);

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     if (username) user.username = username;
//     if (avatar) user.avatar = avatar;

//     await user.save();

//     res.json({
//       success: true,
//       user: {
//         id: user._id,
//         uid: user.uid,
//         email: user.email,
//         username: user.username,
//         avatar: user.avatar,
//       },
//     });
//   } catch (error) {
//     console.error("Update profile error:", error);
//     res.status(400).json({
//       success: false,
//       message: "Profile update failed",
//       error: error.message,
//     });
//   }
// };

// authController.js
import User from "../models/User.js";
import admin from "../config/firebaseAdmin.js";
import jwt from "jsonwebtoken";

/**
 * 🔐 Generate backend JWT
 */
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

/**
 * 🧠 Generate UNIQUE username
 * (prevents Mongo duplicate key error)
 */
const generateUsername = (base, uid) => {
  const clean = (base || "user")
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");

  return `${clean}_${uid.slice(0, 5)}`;
};

/**
 * =====================================================
 * @route   POST /api/auth/firebase
 * @desc    Firebase → MongoDB sync + JWT
 * @access  Public
 * =====================================================
 */
export const firebaseAuth = async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: "Firebase ID token is required",
      });
    }

    // ✅ Verify Firebase token
    const decoded = await admin.auth().verifyIdToken(idToken);
    const { uid, email, name, picture } = decoded;

    if (!uid || !email) {
      return res.status(400).json({
        success: false,
        message: "Invalid Firebase token",
      });
    }

    // ✅ Find user by UID (PRIMARY KEY)
    let user = await User.findOne({ uid });

    if (!user) {
      // 🆕 Create user (first login)
      user = await User.create({
        uid,
        email,
        username: generateUsername(name || email.split("@")[0], uid),
        avatar: picture || "",
      });
    }

    // 🔐 Issue backend JWT
    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        uid: user.uid,
        email: user.email,
        username: user.username,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("🔥 Firebase auth error:", error);

    res.status(400).json({
      success: false,
      message: "Authentication failed",
      error: error.message,
    });
  }
};

/**
 * =====================================================
 * @route   GET /api/auth/me
 * @desc    Get logged-in user
 * @access  Private (JWT)
 * =====================================================
 */
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        uid: user.uid,
        email: user.email,
        username: user.username,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Get current user error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

/**
 * =====================================================
 * @route   PUT /api/auth/profile
 * @desc    Update profile
 * @access  Private (JWT)
 * =====================================================
 */
export const updateProfile = async (req, res) => {
  try {
    const { username, avatar } = req.body;

    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (username) user.username = username;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.json({
      success: true,
      user: {
        id: user._id,
        uid: user.uid,
        email: user.email,
        username: user.username,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(400).json({
      success: false,
      message: "Profile update failed",
    });
  }
};

/**
 * =====================================================
 * @route   POST /api/auth/logout
 * @desc    Logout (client-side token removal)
 * @access  Private
 * =====================================================
 */
export const logoutUser = async (req, res) => {
  res.json({
    success: true,
    message: "Logged out successfully",
  });
};
