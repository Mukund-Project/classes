// Practice (solution)
// To run it: change script.js to solution.js in index.html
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
    await loadRepos(name);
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

async function loadRepos(name) {
  const url = `https://api.github.com/users/${name}/repos?sort=updated&per_page=5`;
  const res = await fetch(url);
  const repos = await res.json();
  const repoList = document.querySelector("#repo-list");
  repoList.innerHTML = "";
  for (const repo of repos) {
    const li = document.createElement("li");
    li.textContent = `${repo.name} (${repo.stargazers_count} stars)`;
    repoList.append(li);
  }
}
