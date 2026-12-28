const form = document.querySelector("#signup");
const email = document.querySelector("#email");
const msg = document.querySelector("#msg");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page reload
  const value = email.value.trim();

  if (!value.includes("@")) {
    msg.textContent = "Enter a valid email";
    msg.className = "text-sm text-red-600";
    return;
  }
  msg.textContent = `Welcome, ${value}!`;
  msg.className = "text-sm text-green-600";
  form.reset();
});
