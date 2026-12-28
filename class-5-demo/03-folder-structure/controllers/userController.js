// what to do for each request
const userModel = require("../models/userModel");

function send(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function getUsers(req, res) {
  send(res, 200, userModel.findAll());
}

function getUser(req, res) {
  const id = Number(req.url.split("/")[2]);
  const user = userModel.findById(id);
  if (!user) return send(res, 404, { error: "User not found" });
  send(res, 200, user);
}

function notFound(req, res) {
  send(res, 404, { error: "Page not found" });
}

module.exports = { getUsers, getUser, notFound };
