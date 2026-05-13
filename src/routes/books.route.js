const express = require("express");
const router = express.Router();
const booksController = require("../Controllers/books.controller");
const Auth = require("../middleware/requireAuth");
const Role = require("../middleware/requireRole");

router
  .route("/")
  .get(booksController.getAllBooks)
  .post(
    Auth.requireAuth,
    Role.requireRole("admin"),
    booksController.createBook,
  );

router
  .route("/:bookId")
  .get(booksController.getOneBook)
  .put(Auth.requireAuth, Role.requireRole("admin"), booksController.updateBook)
  .delete(
    Auth.requireAuth,
    Role.requireRole("admin"),
    booksController.deleteBook,
  );

module.exports = router;
