const express = require("express");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");
const path = require("path");
const authRouter = require("./routes/auth.route");
const userRouter = require("./routes/user.route");
const adminRouter = require("./routes/admin.route");
const booksRouter = require("./routes/books.route");
const authorsRouter = require("./routes/authors.route");
const uploadRouter = require("./routes/upload.route");

dotenv.config();

const app = express();
app.use(express.static(path.join(__dirname, "Images")));
app.use(express.json());

app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

app.get("/", (_req, res) => {
  res.json({
    status: "ok",
  });
});

app.use("/api/books", booksRouter);
app.use("/api/authors", authorsRouter);
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/admin", adminRouter);
app.use("/api/upload", uploadRouter);
module.exports = app;
