const fs = require("fs");

console.log("1. Take the order");

// Sync = wait here until the file is read
const order = fs.readFileSync("order.txt", "utf8");
console.log("2. Food ready:", order.trim());
console.log("3. Serve the next table");
