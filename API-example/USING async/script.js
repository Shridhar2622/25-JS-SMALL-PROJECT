const postListContainer = document.querySelector(".posts-list-container");
const nextBtn = document.querySelector("button")

// Fetch advice
async function fetchMethod() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    const data = await response.json();
    typeEffect(data.slip.advice); // call typing effect
  } catch (e) {
    console.log("Error:", e);
  }
}

// Typing effect function
function typeEffect(text) {
  postListContainer.innerHTML = ""; // clear old advice
  const div = document.createElement("div");
  div.classList.add("advice");
  postListContainer.appendChild(div);

  let i = 0;
  const interval = setInterval(() => {
    div.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 50); // 50ms per character, adjust speed here
}

// Button click
nextBtn.addEventListener("click", fetchMethod);

// Optional: show first advice on load
fetchMethod();
