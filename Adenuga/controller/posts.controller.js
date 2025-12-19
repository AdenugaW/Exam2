const postModel = require("../model/posts.model");
const jwt = require("jsonwebtoken");

const createPost = async (req, res, next) => {
  const body = req.body;
  const userInfo = req.user;
  if (!body.title || !body.desc) {
    const newError = new Error("Provide the needed inputs");
    newError.status = 404;
    next(newError);
  }
  try {
    const newPost = new postModel({ creator: userInfo.userId, ...body });
    const savedPost = await newPost.save();
    return res.json(savedPost);
  } catch (error) {
    next(error);
  }
};

const getPost = async (req, res) => {
  try {
    const getPost = await postModel.find();
    return res.json(getPost);
  } catch (error) {
    next(error);
  }
};

const getSinglePost = async (req, res) => {
  const { id } = req.params;
  try {
    const getSinglePost = await postModel.findById(id);
    return res.json(getSinglePost);
  } catch (error) {
    next(error);
  }
};

const updatePost = async (req, res, next) => {
  const { id, ...others } = req.body;
  const userInfo = req.user;
  const thePost = await postModel.findById(id);
  //check if the post is existing
  if (!thePost) {
    return res.send("Post does not exist!");
  }
  //check the post ownership
  if (userInfo.userId != thePost.creator) {
    return res.send("Unathorized access!");
  }
  try {
    const updatePost = await postModel.findByIdAndUpdate(
      id,
      { ...others },
      { new: true }
    );
    return res.json({ message: "Post updated successfully!" });
  } catch (error) {
    next(error);
  }
};

const deletePost = async (req, res) => {
  const { id } = req.body;
  const userInfo = req.user;
  const thePost = await postModel.findById(id);
  //check if the post is existing
  if (!thePost) {
    return res.send("Post does not exist!");
  }
  //check the post ownership
  if (userInfo.userId != thePost.creator) {
    return res.send("Unathorized access!");
  }
  try {
    await postModel.findByIdAndDelete(id);
    return res.json({ message: "Post deleted successfully!" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createPost, getPost, getSinglePost, updatePost, deletePost };
