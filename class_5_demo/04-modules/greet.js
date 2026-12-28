function greet(name) {
  return `Hello, ${name}!`;
}

function goodbye(name) {
  return `See you, ${name}.`;
}

// share these with other files
module.exports = { greet, goodbye };
