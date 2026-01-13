var city = document.querySelector("input");
var find = document.querySelector("button");
var result = document.querySelector(".result");

find.addEventListener("click", print);

function print() {
  const cityName = city.value.trim();
  if (!cityName) {
    alert("Please enter a city!");
    return;
  }

  const url = `https://wttr.in/${cityName}?format=j1`;

  // Show result window with loader
  result.style.display = "flex";
  result.innerHTML = `<div class="loader"></div>`;

  fetchWeather(url, cityName);
}

async function fetchWeather(url, cityName) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    displayResult(data.current_condition[0], cityName);
  } catch (error) {
    result.innerHTML = `<p>⚠️ Error fetching weather data</p>
     <button class="close-btn" onclick="closeResult()">×</button>`;
    console.log("Error while fetching the data", error);
  }
}

function displayResult(condition, cityName) {
  result.innerHTML = `
    <button class="close-btn" onclick="closeResult()">×</button>
    <h1>${cityName}</h1>
    <h2>Temperature: ${condition.temp_C}°C</h2>
    <h3>Feels like: ${condition.FeelsLikeC}°C</h3>
    <p>Condition: ${condition.weatherDesc[0].value}</p>
  `;
}

function closeResult() {
  result.style.display = "none";
}
