import express from "express";
import User from "../models/User.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

/**
 * 🔹 Sync Firebase user → MongoDB
 */
router.post("/sync", async (req, res) => {
  console.log("HEADERS 👉", req.headers["content-type"]);
  console.log("BODY RAW 👉", req.body);

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ error: "Request body missing" });
  }

  const { uid, email, username } = req.body;

  try {
    let user = await User.findOne({ uid });

    if (!user) {
      user = await User.create({ uid, email, username });
    }

    res.json(user);
  } catch (err) {
    console.error("USER SYNC ERROR ❌", err);
    res.status(500).json({ error: err.message });
  }
});

/**
 * 🔹 GET all users (for chat sidebar / add chat popup)
 * GET /api/users
 */
router.get("/", async (req, res) => {
  try {
    const users = await User.find({}, "username avatar");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:uid", async (req, res) => {
  try {
    const user = await User.findOne({ uid: req.params.uid }).select(
      "username email avatar createdAt"
    );

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
