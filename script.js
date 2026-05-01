// 🌍 BACKEND BASE URL (⬅️ SIRF ISKO CHANGE KARNA HAI)
const BASE_URL = "https://weather-backend-ruti.onrender.com/api";
// 👉 Deploy ke baad yaha apna Render link daal dena
// Example: https://weather-backend.onrender.com

// 🌤 ICON FUNCTION
function getWeatherIcon(condition) {
  condition = condition.toLowerCase();

  if (condition.includes("cloud")) {
    return "https://cdn-icons-png.flaticon.com/512/414/414825.png";
  } else if (condition.includes("rain")) {
    return "https://cdn-icons-png.flaticon.com/512/414/414974.png";
  } else if (condition.includes("clear")) {
    return "https://cdn-icons-png.flaticon.com/512/869/869869.png";
  } else if (condition.includes("snow")) {
    return "https://cdn-icons-png.flaticon.com/512/642/642102.png";
  } else {
    return "https://cdn-icons-png.flaticon.com/512/414/414825.png";
  }
}

// 🔍 GET CURRENT WEATHER
async function getWeather() {
  const city = document.getElementById("cityInput").value;

  if (!city) {
    alert("Enter city name");
    return;
  }

  try {
    const res = await fetch(`${BASE_URL}/weather?city=${city}`);
    const data = await res.json();

    if (!data || data.cod !== 200) {
      alert("City not found or API issue");
      return;
    }

    document.getElementById("cityName").innerText =
      `${data.name} (${new Date().toISOString().split("T")[0]})`;

    document.getElementById("temp").innerText =
      `Temperature: ${data.main.temp}°C`;

    document.getElementById("wind").innerText = `Wind: ${data.wind.speed} m/s`;

    document.getElementById("humidity").innerText =
      `Humidity: ${data.main.humidity}%`;

    document.getElementById("desc").innerText = data.weather[0].description;

    const iconUrl = getWeatherIcon(data.weather[0].main);
    document.getElementById("icon").src = iconUrl;

    getForecast(city);
  } catch (error) {
    console.log(error);
    alert("Something went wrong");
  }
}

// 📊 FORECAST
async function getForecast(city) {
  try {
    const res = await fetch(`${BASE_URL}/forecast?city=${city}`);
    const data = await res.json();

    const forecast = document.getElementById("forecast");
    forecast.innerHTML = "";

    if (!data || !data.list) return;

    for (let i = 0; i < data.list.length; i += 8) {
      const d = data.list[i];

      const iconUrl = getWeatherIcon(d.weather[0].main);

      forecast.innerHTML += `
        <div class="forecast-card">
          <p>${d.dt_txt.split(" ")[0]}</p>

          <img src="${iconUrl}" style="width:50px; height:50px;">

          <p>Temp: ${d.main.temp}°C</p>
          <p>Wind: ${d.wind.speed} m/s</p>
          <p>Humidity: ${d.main.humidity}%</p>
        </div>
      `;
    }
  } catch (error) {
    console.log(error);
  }
}

// 📍 LOCATION
function getLocation() {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    try {
      const res = await fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}`);

      const data = await res.json();

      if (!data || data.cod !== 200) {
        alert("Location fetch failed");
        return;
      }

      document.getElementById("cityInput").value = data.name;
      getWeather();
    } catch (error) {
      console.log(error);
      alert("Location error");
    }
  });
}
