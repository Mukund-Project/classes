let age = 20;
let hasTicket = true;

console.log(age >= 18 && hasTicket); // true  1 && 1 = 1;; 0 && 1 = 0
console.log(age < 13 || hasTicket);  // true  1 || 1 = 1 ;; 0 || 1 = 1 ;; 0 || 0 = 0
console.log(!hasTicket);             // false

// ternary: a short if/else
let label = age >= 18 ? "Adult" : "Minor"; 
console.log(label);                  // Adult


//  (condition 1) ? "conditon a" : "conditon b"