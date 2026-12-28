const countEl = document.querySelector("#count");
const plus = document.querySelector("#plus");
let count = 0;

// click: run this function on every click
plus.addEventListener("click", () => {
  count++;
  countEl.textContent = count;
});

// input: e.target is the element that changed
const nameInput = document.querySelector("#name");
const out = document.querySelector("#out");
nameInput.addEventListener("input", (e) => {
  out.textContent = `Hi, ${e.target.value}`;
});

// keydown: e.key says which key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") nameInput.value = "";
});
