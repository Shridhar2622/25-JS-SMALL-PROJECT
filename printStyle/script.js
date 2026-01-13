const el = document.querySelector("h1");
const text = el.textContent;
let i = 0;
let forward = true; // typing direction

function typeEffect() {
  el.textContent = text.slice(0, i);

  if (forward) {
    i++;
    if (i > text.length) forward = false; // switch to delete
  } else {
    i--;
    if (i < 0) forward = true; // switch to type again
  }
}

setInterval(typeEffect, 200);