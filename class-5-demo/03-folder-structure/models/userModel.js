// the data. An array for now, a real database later
const users = [
  { id: 1, name: "John Doe", city: "Delhi" },
  { id: 2, name: "Jane Doe", city: "Pune" },
];

function findAll() {
  return users;
}

function findById(id) {
  return users.find((user) => user.id === id);
}

module.exports = { findAll, findById };
