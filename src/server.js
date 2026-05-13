const dotenv = require("dotenv");
const connectToDB = require("./config/db");
const http = require("http");
const app = require("./app");

dotenv.config();

async function startserver() {
  await connectToDB();
  const server = http.createServer(app);
  server.listen(process.env.PORT, () => {
    console.log(`server is now listenning to port ${process.env.PORT}`);
  });
}

startserver().catch((err) => {
  console.error("error while starting the server", err);
  process.exit(1);
});
