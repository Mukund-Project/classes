// one element: the first match
const title = document.querySelector("#title"); 
const firstNote = document.querySelector(".note");

// every match: a list you can loop over
const notes = document.querySelectorAll(".note");
console.log(notes.length);   // 2

// by id (older, still common)
const same = document.getElementById("title");
console.log(title === same); // true
