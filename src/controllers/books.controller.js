const asyncHandler = require("express-async-handler");
const Book = require("../Models/books.model");
const validate = require("../lib/validate");

exports.getAllBooks = asyncHandler(async (req, res) => {
  const { minPrice, maxPrice } = req.query;
  let books;
  if (minPrice && maxPrice) {
    books = await Book.find({
      price: { $gte: minPrice, $lte: maxPrice },
    }).populate("author", ["_id", "firstName", "lastName"]);
  } else {
    books = await Book.find().populate("author", [
      "_id",
      "firstName",
      "lastName",
    ]);
  }

  res.status(200).json(books);
});

exports.getOneBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.bookId).populate("author", [
    "_id",
    "firstName",
    "lastName",
  ]);
  if (book) {
    res.status(200).json(book);
  } else {
    res.status(404).json({ error: "Book not found" });
  }
});

exports.createBook = asyncHandler(async (req, res) => {
  const { error } = validate.validateCreateBook(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  const newBook = new Book({
    title: req.body.title,
    author: req.body.author,
    description: req.body.description,
    price: req.body.price,
    cover: req.body.cover,
  });
  const book = await newBook.save();
  res.status(201).json(book);
});

exports.updateBook = asyncHandler(async (req, res) => {
  const { error } = validate.validateUpdateBook(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  const book = await Book.findByIdAndUpdate(
    req.params.bookId,
    {
      $set: {
        title: req.body.title,
        author: req.body.author,
        description: req.body.description,
        price: req.body.price,
        cover: req.body.cover,
      },
    },
    {
      new: true,
    },
  );
  res.status(200).json(book);
});

exports.deleteBook = asyncHandler(async (req, res) => {
  const book = await Book.findById(req.params.bookId);
  if (book) {
    await Book.findByIdAndDelete(req.params.bookId);
    return res.status(200).json({ message: "Book Has been Deleted" });
  } else {
    return res.status(404).json({ error: "Book not found" });
  }
});
