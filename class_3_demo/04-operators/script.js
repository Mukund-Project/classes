// math
let a = 10;
let b = 3;
console.log(a + b);   // 13
console.log(a % b);   // 1 (remainder)
console.log(a ** 2);  // 100
a += 5;               // a is now 15
a++;                  // a is now 16

// compare: the answer is true or false
console.log(5 > 3);     // true
console.log(5 === "5"); // false
console.log(5 == "5");  // true
console.log(5 !== 4);   // true

console.log(0 == "");           // true  ("" converts to 0)
console.log(0 == false);        // true  (false converts to 0)
console.log(null == undefined); // true  (special rule)

console.log(0 === "");           // false
console.log(0 === false);        // false
console.log(null === undefined); // false