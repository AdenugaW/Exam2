const mongoose = require("mongoose");

// create a post schema
const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      required: true,
    },
    previewpic: {
      type: String,
    },
    previewVid: {
      type: String,
    },
    creator: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const postModel = mongoose.model("Posts", postSchema);

module.exports = postModel;
