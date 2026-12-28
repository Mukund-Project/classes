// Practice (starter): show the user's 5 latest repos in #repo-list
// API: https://api.github.com/users/NAME/repos?sort=updated&per_page=5
// 1. Write async function loadRepos(name): fetch, then res.json()
// 2. Clear #repo-list, then add one <li> per repo: name and stars
// 3. Call it from loadUser, right after showUser(user)

const form = document.querySelector("#search");
const input = document.querySelector("#username");
const statusEl = document.querySelector("#status");
const card = document.querySelector("#card");

function showUser(user) {
  document.querySelector("#avatar").src = user.avatar_url;
  document.querySelector("#name").textContent = user.name || user.login;
  document.querySelector("#repos").textContent =
    `${user.public_repos} public repos`;
  card.classList.remove("hidden");
}

async function loadUser(name) {
  statusEl.textContent = "Loading...";
  try {
    const url = `https://api.github.com/users/${name}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("User not found");
    const user = await res.json();
    showUser(user);
    statusEl.textContent = "";
  } catch (err) {
    statusEl.textContent = err.message;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  card.classList.add("hidden");
  loadUser(input.value.trim());
});
