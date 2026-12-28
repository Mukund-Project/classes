// which URL goes to which controller
const users = require("../controllers/userController");

function userRoutes(req, res) {
  const { method, url } = req;

  if (method === "GET" && url === "/users") {
    return users.getUsers(req, res);
  }
  if (method === "GET" && url.startsWith("/users/")) {
    return users.getUser(req, res);
  }
  users.notFound(req, res);
}

module.exports = userRoutes;
