import { Router } from "express";

import {

  createPost,

  updatePost,

  deletePost

}
from "./post.controller.js";

import {
  authMiddleware
}
from "../../config/middleware/auth.middleware.js";

const router = Router();

router.post(
  "/",
  authMiddleware,
  createPost
);

router.patch(
  "/:id",
  authMiddleware,
  updatePost
);

router.delete(
  "/:id",
  authMiddleware,
  deletePost
);

export default router;