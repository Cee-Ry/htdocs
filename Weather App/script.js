const citySelect = document.getElementById("city-select");
const getWeatherBtn = document.getElementById("get-weather-btn");
const weatherCard = document.getElementById("weather-card");

const weatherIcon = document.getElementById("weather-icon");
const mainTemperature = document.getElementById("main-temperature");
const feelsLike = document.getElementById("feels-like");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const windGust = document.getElementById("wind-gust");
const weatherMain = document.getElementById("weather-main");
const locationEl = document.getElementById("location");

async function getWeather(city) {
  try {
    const res = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );

    if (res.ok === false) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    return await res.json();
  } catch (err) {
    console.log(err);
  }
}

const setText = (element, value) => {
  const missing = value === undefined || value === null;
  element.textContent = missing ? "N/A" : value;
  element.classList.toggle("na", missing);
};

async function showWeather(city) {
  const selectedCity = city || citySelect.value;
  if (!selectedCity) return;

  const data = await getWeather(selectedCity);

  if (!data) {
    alert("Something went wrong, please try again later");
    return;
  }

  const icon = data.weather?.[0]?.icon;
  if (icon) {
    weatherIcon.src = icon;
    weatherIcon.alt = data.weather[0].description ?? "Weather icon";
  } else {
    weatherIcon.removeAttribute("src");
    weatherIcon.alt = "N/A";
  }

  setText(mainTemperature, data.main?.temp);
  setText(feelsLike, data.main?.feels_like);
  setText(humidity, data.main?.humidity);
  setText(wind, data.wind?.speed);
  setText(windGust, data.wind?.gust);
  setText(weatherMain, data.weather?.[0]?.main);
  setText(locationEl, data.name);

  weatherCard.classList.remove("hidden");
}

getWeatherBtn.addEventListener("click", () => {
  if (!citySelect.value) return;
  showWeather(citySelect.value);
});
