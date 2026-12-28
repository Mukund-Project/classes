// starts the app
const http = require("http");
const config = require("./config/config");
const logger = require("./middleware/logger");
const userRoutes = require("./routes/userRoutes");

const server = http.createServer((req, res) => {
  logger(req);
  userRoutes(req, res);
});

server.listen(config.port, () => {
  console.log(`Open http://localhost:${config.port}/users`);
});
