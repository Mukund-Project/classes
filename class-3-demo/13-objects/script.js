const student = {
  name: "Asha",
  age: 20,
  skills: ["HTML", "CSS"],
  greet() {
    return `Hi, I'm ${this.name}`;
  },
};

console.log(student.name);    // Asha
console.log(student["age"]);  // 20
student.city = "Pune";        // add a key
console.log(student.greet()); // Hi, I'm Asha

// an array of objects
const users = [
  { name: "Asha", age: 20 },
  { name: "Ravi", age: 17 },
];
const adults = users.filter(u => u.age >= 18);
console.log(adults); // [{ name: "Asha", ... }]
