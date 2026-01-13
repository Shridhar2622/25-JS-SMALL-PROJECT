const prev = document.getElementById("prev");
const next = document.getElementById("next");
const add = document.getElementById("add");
const slider = document.querySelector(".slider");
const pointsContainer = document.querySelector(".points");

let catImages = 3; // initial fetch
let currentIndex = 0;

// Fetch cat images
async function fetchImages(limit = 3) {
  const response = await fetch(`https://api.thecatapi.com/v1/images/search?limit=${limit}`);
  const data = await response.json();
  displayData(data);
}

// Display images and points
function displayData(data) {
  // Add images to slider
  data.forEach(cat => {
    const img = document.createElement("img");
    img.src = cat.url;
    img.alt = "Random Cat";
    img.className = "screen";
    slider.appendChild(img);
  });

  updatePoints();
  showImage(currentIndex);
}

// Show only current image
function showImage(index) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((img, i) => img.style.display = i === index ? "block" : "none");

  const points = document.querySelectorAll(".point");
  points.forEach((p, i) => p.style.backgroundColor = i === index ? "black" : "white");
}

// Update points
function updatePoints() {
  pointsContainer.innerHTML = "";
  const screens = document.querySelectorAll(".screen");
  screens.forEach(() => {
    const div = document.createElement("div");
    div.className = "point";
    pointsContainer.appendChild(div);
  });
}

// Next / Prev functionality
next.addEventListener("click", () => {
  const screens = document.querySelectorAll(".screen");
  currentIndex = (currentIndex + 1) % screens.length;
  showImage(currentIndex);
});

prev.addEventListener("click", () => {
  const screens = document.querySelectorAll(".screen");
  currentIndex = (currentIndex - 1 + screens.length) % screens.length;
  showImage(currentIndex);
});

// Add more cats
add.addEventListener("click", () => {
  fetchImages(3); // fetch 3 more images
});

// Initial fetch
fetchImages(catImages);
