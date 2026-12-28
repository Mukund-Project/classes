// for: count from 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// while: repeat until it is false
let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}

// for...of: walk through an array
const fruits = ["apple", "mango", "kiwi"];
for (const fruit of fruits) {
  if (fruit === "mango") continue;
  console.log(fruit);
}
