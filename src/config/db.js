const mongoose = require("mongoose");

async function connectToDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("mongo connection is successfully established");
  } catch (err) {
    console.error("mongoDB connection error!");
    process.exit(1);
  }
}

module.exports = connectToDB;
