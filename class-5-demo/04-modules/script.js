// "./" means: look in this folder
const { greet, goodbye } =
  require("./greet");

console.log(greet("John Doe"));
console.log(goodbye("John Doe"));
