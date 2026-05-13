const express = require("express");
const Auth = require("../middleware/requireAuth");
const userController = require("../Controllers/user.controller");
const Role = require("../middleware/requireRole");

const router = express.Router();

router.get("/me", Auth.requireAuth, (req, res) => {
  const authUser = req.user;

  return res.json({
    User: authUser,
  });
});

router
  .route("/:userId")
  .put(Auth.requireAuth, userController.updateUser)
  .get(Auth.requireAuth, userController.getOneUser)
  .delete(Auth.requireAuth, userController.deleteUser);

router
  .route("/")
  .get(Auth.requireAuth, Role.requireRole("admin"), userController.getAllUsers);

module.exports = router;
