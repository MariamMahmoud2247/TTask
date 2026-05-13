import { User }
from "./user.model.js";

import { BcryptService }
from "../../services/bcrypt.service.js";

import { TokenService }
from "../../services/token.service.js";

import {
  validateEmail,
  validatePassword
}
from "../../utils/validation.js";

const bcryptService =
new BcryptService();

const tokenService =
new TokenService();


// =========================
// Signup
// =========================

export const signup =
async (req, res) => {

  const {
    username,
    email,
    password
  } = req.body;

  if (!validateEmail(email)) {

    return res.json({
      message: "Invalid Email"
    });
  }

  if (!validatePassword(password)) {

    return res.json({
      message:
      "Password must be at least 6 chars"
    });
  }

  const exist =
  await User.findOne({ email });

  if (exist) {

    return res.json({
      message: "Email already exists"
    });
  }

  const hash =
  await bcryptService.hash(password);

  const user =
  await User.create({

    username,

    email,

    password: hash
  });

  res.json({
    message: "Signup Success",
    user
  });
};


// =========================
// Login
// =========================

export const login =
async (req, res) => {

  const {
    email,
    password
  } = req.body;

  const user =
  await User.findOne({ email });

  if (!user) {

    return res.json({
      message: "User not found"
    });
  }

  const match =
  await bcryptService.compare(
    password,
    user.password
  );

  if (!match) {

    return res.json({
      message: "Invalid Password"
    });
  }

  const token =
  tokenService.generateToken({

    id: user._id,

    email: user.email
  });

  res.json({

    message: "Login Success",

    token
  });
};


// =========================
// Update Profile
// =========================

export const updateProfile =
async (req, res) => {

  const user =
  await User.findByIdAndUpdate(

    req.user.id,

    req.body,

    { new: true }
  );

  res.json({

    message: "Profile Updated",

    user
  });
};


// =========================
// Delete Profile
// =========================

export const deleteProfile =
async (req, res) => {

  await User.findByIdAndDelete(
    req.user.id
  );

  res.json({
    message: "Profile Deleted"
  });
};