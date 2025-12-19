const express = require("express");
const route = express.Router();
const {
  createPost,
  getPost,
  getSinglePost,
  updatePost,
  deletePost,
} = require("../controller/posts.controller");

const { authentication } = require("../middlewares/authentication.middlewares");

route.post("/post", authentication, createPost);
route.get("/post", getPost);
route.get("/post/:id", getSinglePost);
route.put("/post", authentication, updatePost);
route.delete("/post", authentication, deletePost);
module.exports = route;
