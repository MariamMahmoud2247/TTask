import { Post }
from "./post.model.js";


// =========================
// Create Post
// =========================

export const createPost =
async (req, res) => {

  const post =
  await Post.create({

    title: req.body.title,

    content: req.body.content,

    userId: req.user.id
  });

  res.json({

    message: "Post Created",

    post
  });
};


// =========================
// Update Post
// =========================

export const updatePost =
async (req, res) => {

  const post =
  await Post.findOneAndUpdate(

    {

      _id: req.params.id,

      userId: req.user.id
    },

    req.body,

    { new: true }
  );

  if (!post) {

    return res.json({

      message:
      "You can update only your posts"
    });
  }

  res.json({

    message: "Post Updated",

    post
  });
};


// =========================
// Delete Post
// =========================

export const deletePost =
async (req, res) => {

  const post =
  await Post.findOneAndDelete({

    _id: req.params.id,

    userId: req.user.id
  });

  if (!post) {

    return res.json({

      message:
      "You can delete only your posts"
    });
  }

  res.json({

    message: "Post Deleted"
  });
};