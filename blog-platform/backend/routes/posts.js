const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

/* CREATE POST */
router.post("/", async (req, res) => {
  const post = new Post(req.body);
  await post.save();
  res.json(post);
});

/* GET POSTS */
router.get("/", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

/* ADD COMMENT */
router.post("/:id/comment", async (req, res) => {
  const post = await Post.findById(req.params.id);

  post.comments.push(req.body);

  await post.save();

  res.json(post);
});

module.exports = router;