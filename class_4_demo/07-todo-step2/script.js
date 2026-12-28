const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");

function addTask(text) {
  const li = document.createElement("li");
  li.className = "flex gap-2 bg-white p-3 shadow";

  const span = document.createElement("span");
  span.className = "flex-1";
  span.textContent = text;

  const del = document.createElement("button");
  del.className = "delete text-red-600";
  del.textContent = "Delete";

  li.append(span, del);
  list.append(li);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value.trim());
  input.value = "";
});

// one listener on the list handles every task
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  if (e.target.matches(".delete")) {
    li.remove();
  } else {
    li.classList.toggle("line-through");
  }
});
