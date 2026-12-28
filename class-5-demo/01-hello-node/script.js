// JavaScript running outside the browser
console.log("Hello from Node, John Doe");
console.log("Node version:", process.version);

// the browser gives you window and document
// Node does not have them
console.log(typeof window);    // undefined
console.log(typeof document);  // undefined

// Node gives you your computer instead
console.log("This folder:", __dirname);
