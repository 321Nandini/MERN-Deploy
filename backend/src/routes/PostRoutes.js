// acts as the api endpoint for post-related operations

import express from "express";
import * as postController from "../controllers/postController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

// 🔐 CREATE POST (LOGIN REQUIRED)
router.post("/", protectRoute, postController.createPost);

// 🌍 GET ALL POSTS (PUBLIC)
router.get("/", postController.getPosts);

// 🌍 GET SINGLE POST (PUBLIC)
router.get("/:id", postController.getPostById);

// 🔐 LIKE POST (LOGIN REQUIRED)
router.post("/:id/like", protectRoute, postController.likePost);

// 🔐 ADD COMMENT (LOGIN REQUIRED)
router.post("/:id/comments", protectRoute, postController.addComment);

export default router;
