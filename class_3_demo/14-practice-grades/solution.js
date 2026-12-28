// Practice: grade calculator (solution)
// To run it: change script.js to solution.js in index.html
const students = [
  { name: "Asha", marks: 72 },
  { name: "Ravi", marks: 95 },
  { name: "Meera", marks: 48 },
  { name: "Kabir", marks: 66 },
  { name: "Zoya", marks: 81 },
];

function getGrade(marks) {
  if (marks >= 90) return "A";
  if (marks >= 60) return "B";
  return "C";
}

for (const s of students) {
  console.log(`${s.name}: ${s.marks} (${getGrade(s.marks)})`);
}

const passed = students.filter(s => s.marks >= 60);
const names = passed.map(s => s.name);
console.log("Passed: " + names.join(", "));

const total = students.reduce((sum, s) => sum + s.marks, 0);
console.log("Average: " + total / students.length);
