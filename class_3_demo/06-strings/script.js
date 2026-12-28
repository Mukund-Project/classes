const name = "Asha";
const city = "Pune";

// join with +
console.log("Hi " + name + "!");

// template literal: backticks

`` 
const msg = `Hi ${name} from ${city}`;
console.log(msg);

// string methods
const s = "Hello JS"; 
console.log(s.length);         // 8
console.log(s.toUpperCase());  // HELLO JS  
console.log(s.includes("JS")); // true
console.log(s.slice(0, 5));    // Hello
console.log("  hi  ".trim());  // hi
console.log("  hi  ");