const express = require("express");
const Auth = require("../middleware/requireAuth");
const Role = require("../middleware/requireRole");
const User = require("../models/user.model");

const router = express.Router();

router.get(
  "/users",
  Auth.requireAuth,
  Role.requireRole("admin"),
  async (_req, res) => {
    try {
      const users = await User.find(
        {},
        {
          email: 1,
          role: 1,
          isEmailVerified: 1,
          createdAt: 1,
        },
      ).sort({ createdAt: -1 });

      const result = users.map((u) => ({
        id: u.id,
        email: u.email,
        role: u.role,
        isEmailVerified: u.isEmailVerified,
        createdAt: u.createdAt,
      }));

      return res.json({ users: result });
    } catch (err) {
      console.log(err);
      return res.status(500).json({
        message: "Internal server error",
      });
    }
  },
);

module.exports = router;
