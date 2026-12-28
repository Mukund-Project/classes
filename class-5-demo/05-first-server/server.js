const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);
  res.end("Hello John Doe");
});

server.listen(3000, () => {
  console.log("Open http://localhost:3000");
});
