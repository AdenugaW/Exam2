const userModel = require("../model/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const createUser = async (req, res) => {
  const { password, ...others } = req.body;
  // check if a user is existing
  const isUser = await userModel.findOne({ email: others.email });
  if (isUser) {
    return res.json({ message: "User already exist!!" });
  }
  // hash the password of the user
  const hashPassword = bcrypt.hashSync(password, 10);
  try {
    const newUser = userModel({ ...others, password: hashPassword });
    const saveduser = await newUser.save();
    return res.json({ message: "You are successfully registered" });
  } catch (error) {
    next(error);
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  // check if an email is existing or not
  const isUser = await userModel.findOne({ email });
  if (!isUser) {
    return res.json({ message: "User does not exists" });
  }
  // confirm password
  const isPassword = bcrypt.compareSync(password, isUser.password);
  if (!isPassword) {
    return res.json({ message: "Password is not correct" });
  }
  try {
    const payload = { userId: isUser.id, name: isUser.name };
    const token = jwt.sign(payload, process.env.SIG_SECRET);
    res.cookie("token", token);
    return res.json(isUser);
  } catch (error) {
    next(error);
  }
};

const getUser = async (req, res) => {
  try {
    const getUser = await userModel.find();
    return res.json(getUser);
  } catch (error) {
    next(error);
  }
};

const getSingleUser = async (req, res) => {
  const { id } = req.params;
  try {
    const getSingleUser = await userModel.findById(id);
    return res.json(getSingleUser);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res) => {
  const { id } = req.body;
  try {
    const deleteUser = await userModel.findByIdAndDelete(id);
    return res.json(deleteUser);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res) => {
  const { ...body } = req.body;
  const { id } = req.body;
  try {
    const updateUser = await userModel.findByIdAndUpdate(
      id,
      { ...body },
      { new: true }
    );
    return res.json(updateUser);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createUser,
  getUser,
  getSingleUser,
  deleteUser,
  updateUser,
  loginUser,
};
