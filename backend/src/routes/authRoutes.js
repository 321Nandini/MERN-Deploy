// import express from "express";
// import admin from "../config/firebaseAdmin.js";
// import User from "../models/User.js";
// import jwt from "jsonwebtoken";

// const router = express.Router();

// router.post("/firebase", async (req, res) => {
//   try {
//     const { idToken } = req.body;
//     if (!idToken) {
//       return res.status(400).json({ error: "Missing ID token" });
//     }

//     // ✅ Verify Firebase token
//     const decoded = await admin.auth().verifyIdToken(idToken);

//     const { uid, email, name, picture } = decoded;

//     // 🔄 Sync Mongo user
//     let user = await User.findOne({ uid });
//     if (!user) {
//       user = await User.create({
//         uid,
//         email,
//         username: name || email.split("@")[0],
//         avatar: picture || "",
//       });
//     }

//     // 🔐 Optional backend JWT
//     const token = jwt.sign(
//       { userId: user._id },
//       process.env.JWT_SECRET,
//       { expiresIn: "7d" }
//     );

//     res.json({ user, token });
//   } catch (err) {
//     console.error("Firebase auth error:", err);
//     res.status(401).json({ error: "Invalid Firebase token" });
//   }
// });

// export default router;


import express from "express";
import {
  firebaseAuth,
  getCurrentUser,
  updateProfile,
} from "../controllers/authController.js";
import protectRoute from "../middleware/protectRoute.js";
import admin from "../config/firebaseAdmin.js";
import jwt from "jsonwebtoken"

const router = express.Router();

router.post("/firebase", firebaseAuth);
router.get("/me", protectRoute, getCurrentUser);
router.put("/profile", protectRoute, updateProfile);

export default router;
