const User = require("../Models/user.model");
const validate = require("../lib/validate");
const bcrypt = require("bcryptjs");
const asyncHandler = require("express-async-handler");

exports.updateUser = asyncHandler(async (req, res) => {
  const { error } = validate.validateUpdateUser(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  if (req.body.password) {
    req.body.passwordHash = await bcrypt.hash(req.body.password, 10);
    delete req.body.password;
  }

  const user = await User.findByIdAndUpdate(
    req.params.userId,
    {
      $set: {
        email: req.body.email,
        username: req.body.name,
        passwordHash: req.body.passwordHash,
      },
    },
    { new: true },
  ).select("-passwordHash");

  res.status(200).json(user);
});

exports.getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}, { __v: false }).select("-password");
  res.status(200).json(users);
});

exports.getOneUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId).select("-password");
  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ error: "User Not Found" });
  }
});

exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.userId);
  if (user) {
    await User.findByIdAndDelete(req.params.userId);
    return res.status(200).json({ message: "User Has been Deleted" });
  } else {
    return res.status(404).json({ error: "User Not Found" });
  }
});
