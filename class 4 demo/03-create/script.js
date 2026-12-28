const list = document.querySelector("#list");
const tasks = ["Learn the DOM", "Practise events"];

for (const task of tasks) {
  const li = document.createElement("li");
  li.textContent = task;
  li.className = "rounded bg-white p-3 shadow";
  list.append(li);
}

// remove the first item
list.firstElementChild.remove();
