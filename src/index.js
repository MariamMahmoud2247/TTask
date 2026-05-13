import express from "express";
import dotenv from "dotenv";

import { connectDB }
from "./config/db.js";

import userRoutes
from "./modules/users/user.routes.js";

import postRoutes
from "./modules/posts/post.routes.js";

dotenv.config();

const app = express();

app.use(express.json());

connectDB();

app.use("/users", userRoutes);

app.use("/posts", postRoutes);

app.listen(process.env.PORT, () => {

  console.log(
    `Server running on port ${process.env.PORT}`
  );
});