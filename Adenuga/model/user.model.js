const mongoose = require("mongoose");

// create a schema
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ["Basic", "Premium"],
    default: "Basic",
  },
  age: Number,
  maritalStatus: Boolean,
});

// create a model
const model = mongoose.model("User", userSchema);

module.exports = model;
