// 1. function declaration
function greet(name) {
  return `Hello, ${name}!`;
}

// 2. arrow function
const add = (a, b) => a + b;

// 3. default parameter
function welcome(name = "friend") {
  return "Welcome, " + name;
}

console.log(greet("Asha"));
console.log(add(2, 3));
console.log(welcome());
