const fs = require("fs");

console.log("1. Take the order");

// no Sync = start it, carry on, come back later
fs.readFile("order.txt", "utf8", (err, order) => {
  if (err) return console.log("Error:", err.message);
  console.log("3. Food ready:", order.trim());
});

console.log("2. Serve the next table");
