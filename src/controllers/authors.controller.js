const asyncHandler = require("express-async-handler");
const validate = require("../lib/validate");
const Author = require("../models/authors.model");

exports.getAllAuthors = asyncHandler(async (req, res) => {
  const { pageNumber } = req.query;
  const authorsPerPage = 3;
  const authors = await Author.find({}, { __v: false, _id: false })
    .skip((pageNumber - 1) * authorsPerPage)
    .limit(authorsPerPage);
  res.status(200).json(authors);
});

exports.getOneAuthor = asyncHandler(async (req, res) => {
  const author = await Author.findById(req.params.authorId, {
    __v: false,
    _id: false,
  });
  if (author) {
    res.status(200).json(author);
  } else {
    res.status(404).json({ error: "author not found" });
  }
});

exports.createAuthor = asyncHandler(async (req, res) => {
  const { error } = validate.validateCreateAuthor(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  const newAuthor = new Author({
    firstName: req.body.firstName,
    lastName: req.body.lastName,
    nationality: req.body.nationality,
    image: req.body.image,
  });
  const author = await newAuthor.save();
  res.status(201).json(author);
});

exports.updateAuthor = asyncHandler(async (req, res) => {
  const { error } = validate.validateUpdateAuthor(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const author = await Author.findByIdAndUpdate(
    req.params.authorId,
    {
      $set: {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        nationality: req.body.nationality,
        image: req.body.image,
      },
    },
    { new: true },
  ).select("-_id -__v");
  res.status(200).json(author);
});

exports.deleteAuthor = asyncHandler(async (req, res) => {
  const author = await Author.findById(req.params.authorId);
  if (author) {
    await Author.findByIdAndDelete(req.params.authorId);
    return res.status(200).json({ message: "author Has been Deleted" });
  } else {
    return res.status(404).json({ error: "author not found" });
  }
});
