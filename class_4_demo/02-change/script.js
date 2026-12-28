const title = document.querySelector("#title");
const box = document.querySelector("#box");

title.textContent = "Welcome, Asha";
title.innerHTML = "Welcome, <em>Asha</em>";

title.classList.add("text-blue-600");
box.classList.remove("hidden");
box.classList.toggle("italic");

title.style.letterSpacing = "2px";
title.setAttribute("title", "Hi there");
