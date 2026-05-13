const Book = require("./Models/books.model");
const Author = require("./Models/authors.model");
const { books, authors } = require("./data");
require("dotenv").config();
const connectToDB = require("./Config/db");

const importBooks = async () => {
  try {
    await Book.insertMany(books);
    console.log("Books imported");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

const importAuthors = async () => {
  try {
    await Author.insertMany(authors);
    console.log("Authors imported");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

const RemoveBooks = async () => {
  try {
    await Book.deleteMany();
    console.log("Books removed");
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

const run = async () => {
  await connectToDB();

  if (process.argv[2] === "-import-book") {
    await importBooks();
  } else if (process.argv[2] === "-remove-book") {
    await removeBooks();
  } else if (process.argv[2] === "-import-author") {
    await importAuthors();
  }
};

run();
