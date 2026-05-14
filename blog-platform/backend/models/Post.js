const mongoose = require("mongoose");

const PostSchema = new mongoose.Schema({
  title: String,
  content: String,
  comments: [
    {
      user: String,
      text: String
    }
  ]
});

module.exports = mongoose.model("Post", PostSchema);