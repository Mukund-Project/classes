// runs before the route, for every request
function logger(req) {
  const time = new Date().toLocaleTimeString();
  console.log(time, req.method, req.url);
}

module.exports = logger;
