const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");

function addTask(text, done = false) {
  const li = document.createElement("li");
  li.className = "flex gap-2 bg-white p-3 shadow";
  if (done) li.classList.add("line-through");

  const span = document.createElement("span");
  span.className = "flex-1";
  span.textContent = text;

  const del = document.createElement("button");
  del.className = "delete text-red-600";
  del.textContent = "Delete";

  li.append(span, del);
  list.append(li);
}

// save: turn the tasks into a JSON string
function save() {
  const tasks = [];
  list.querySelectorAll("li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").textContent,
      done: li.classList.contains("line-through"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// load: turn the JSON string back into tasks
function load() {
  const saved = localStorage.getItem("tasks");
  const tasks = JSON.parse(saved) || [];
  tasks.forEach((t) => addTask(t.text, t.done));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value.trim());
  input.value = "";
  save();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  if (e.target.matches(".delete")) {
    li.remove();
  } else {
    li.classList.toggle("line-through");
  }
  save();
});

load();
