const express = require("express");
const {
  createUser,
  getUser,
  getSingleUser,
  updateUser,
  deleteUser,
  loginUser,
} = require("../controller/user.controller");
const route = express.Router();

route.post("/user", createUser);
route.post("/user/login", loginUser);
route.get("/user", getUser);
route.get("/user/:id", getSingleUser);
route.delete("/user", deleteUser);
route.put("/user", updateUser);

module.exports = route;
