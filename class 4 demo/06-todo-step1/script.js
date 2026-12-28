const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");

function addTask(text) {
  const li = document.createElement("li");
  li.className = "rounded bg-white p-3 shadow";
  li.textContent = text;
  list.append(li);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value.trim());
  input.value = "";
});
