const express = require("express");
const mongoose = require("mongoose");
const cookie = require("cookie-parser");
const userRoute = require("./route/user.route");
const postsRoute = require("./route/posts.route");
const env = require("dotenv");
env.config();

mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("Mongoose connected successfully!"))
  .catch((error) => console.log("Error happened"));

// create backend app
const app = express();
app.use(express.json());
app.use(cookie());
app.use((error, req, res, next) => {
  return res
    .status(error.status || 501)
    .json({ message: error.message || "Server Error" });
});
app.use(userRoute);
app.use(postsRoute);

//listen to a port
app.listen(5000, () => {
  console.log("App is running");
});
