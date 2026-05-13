import { Router } from "express";

import {

  signup,

  login,

  updateProfile,

  deleteProfile

}
from "./user.controller.js";

import {
  authMiddleware
}
from "../../config/middleware/auth.middleware.js";
const router = Router();

router.post("/signup", signup);

router.post("/login", login);

router.patch(
  "/update",
  authMiddleware,
  updateProfile
);

router.delete(
  "/delete",
  authMiddleware,
  deleteProfile
);

export default router;