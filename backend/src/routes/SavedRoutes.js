// import express from "express";
// import * as savedController from "../controllers/savedController.js";

// const router = express.Router();

// // POST /api/saved - save/upsert a post
// router.post("/", savedController.savePost);

// // GET /api/saved - list saved posts
// router.get("/", savedController.getSaved);

// // DELETE /api/saved/:postId - remove saved post by postId
// router.delete("/:postId", savedController.unsavePost);

// export default router;

import express from "express";
import * as savedController from "../controllers/savedController.js";
import protectRoute from "../middleware/protectRoute.js";

const router = express.Router();

// ✅ Save / Unsave post
router.post("/", protectRoute, savedController.savePost);

// ✅ Get logged-in user's saved posts
router.get("/", protectRoute, savedController.getSaved);

// ✅ Remove saved post
router.delete("/:postId", protectRoute, savedController.unsavePost);

export default router;
