const express = require("express");
const router = express.Router();
const authorsController = require("../Controllers/authors.controller");
const Auth = require("../middleware/requireAuth");
const Role = require("../middleware/requireRole");

router
  .route("/")
  .get(authorsController.getAllAuthors)
  .post(
    Auth.requireAuth,
    Role.requireRole("admin"),
    authorsController.createAuthor,
  );

router
  .route("/:authorId")
  .get(authorsController.getOneAuthor)
  .put(
    Auth.requireAuth,
    Role.requireRole("admin"),
    authorsController.updateAuthor,
  )
  .delete(
    Auth.requireAuth,
    Role.requireRole("admin"),
    authorsController.deleteAuthor,
  );

module.exports = router;
