
import { useState, useEffect } from 'react'
import "@fortawesome/fontawesome-free/css/all.min.css";
import { format } from "date-fns";
import axios from "axios";
import "./index.css";

function App() {
  const [weatherData, setWeatherData] = useState({});

  // Fetch weather data for a city
  const fetchWeather = async (city) => {
    try {
      const response = await axios(
        `https://api.weatherapi.com/v1/forecast.json?key=f176372cce4f4c67a34121425261509&q=${encodeURIComponent(city)}&days=1`
      );

      setWeatherData({
        ...response.data.current,
        cityName: response.data.location.name,
        chance_of_rain: response.data.forecast.forecastday[0].day.daily_chance_of_rain
      });

    } catch (error) {
      alert("City not found! Please enter a valid city name.");
    }
  };

  // Load Karachi weather automatically when website opens
  useEffect(() => {
    fetchWeather("Karachi");
  }, []);

  // Search weather for entered city
  const getWeather = (event) => {
    event.preventDefault();

    const city = event.currentTarget.elements.city.value.trim();

    if (city) {
      fetchWeather(city);
    }
  };

  return (
    <>
      <div className="main-container">
        <div className="header">
          <h1>
            <i id="cloud" className="fa-solid fa-cloud-sun"></i>
            {" "}Weather App
          </h1>

          <p id="current-date">
            {format(new Date(), "EEE, dd MMM yyyy")}
          </p>
        </div>

        <div className="form-box">
          <form onSubmit={getWeather}>
            <input
              type="text"
              id="input-value"
              name="city"
              required
              placeholder="Search/Enter a city.."
            />

            <button type="submit">
              <i className="fa-solid fa-magnifying-glass"></i>
              <b>Check Weather </b>
            </button>
          </form>
        </div>

        <section className="weather-hero">
          <div className="temperature">
            <div className="sun">
              <img
                src="https://png.pngtree.com/png-vector/20260709/ourmid/pngtree-cute-sun-behind-cloud-png-image_19734826.webp"
                alt="Sunny weather"
              />
            </div>

            <div className="temp-content">
              <p>Current temperature</p>

              <h1 className="h1-temp" id="temp-value-c">
                {weatherData.temp_c}°C
              </h1>
            </div>
          </div>

          <div className="temp-content">
            <p className="location-label">
              <i className="fa-solid fa-location-dot"></i>
              Currently in
            </p>

            <h2 id="city">
              {weatherData.cityName || "Karachi"}
            </h2>
          </div>
        </section>

        <div className="section-heading">
          <p>Today’s details</p>
        </div>

        <div className="metrics" id="table">

          <div className="metric">
            <i className="fa-solid fa-temperature-half"></i>
            <span>Feels like</span>

            <strong id="feels-like-c">
              {weatherData.feelslike_c}°C
            </strong>
          </div>

          <div className="metric">
            <i className="fa-solid fa-temperature-low"></i>
            <span>Fahrenheit</span>

            <strong id="temp-value-f">
              {weatherData.temp_f}°F
            </strong>
          </div>

          <div className="metric">
            <i className="fa-solid fa-temperature-arrow-up"></i>
            <span>Feels like F</span>

            <strong id="feels-like-f">
              {weatherData.feelslike_f}°F
            </strong>
          </div>

          <div className="metric">
            <i className="fa-solid fa-droplet"></i>
            <span>Humidity</span>

            <strong id="humi-value">
              {weatherData.humidity}%
            </strong>
          </div>

          <div className="metric">
            <i className="fa-solid fa-cloud-rain"></i>
            <span>Chance of rain</span>

            <strong id="rain-chances">
              {weatherData.chance_of_rain}%
            </strong>
          </div>

          <div className="metric">
            <i className="fa-solid fa-wind"></i>
            <span>Wind speed</span>

            <strong id="wind-speed">
              {weatherData.wind_kph} km/h
            </strong>
          </div>

        </div>

        <div className="footer-note">
          <span>Responsive Weather App, Made by Ghulam Hassan .</span>
        </div>
      </div>
    </>
  )
}

export default App





















// import { useState } from "react";
// import axios from "axios";

// function App() {
//   const [weather, setWeather] = useState(null);
//   const [error, setError] = useState("");

//   const getWeather = async (event) => {
//     event.preventDefault();

//     const city = event.target.elements.city.value.trim();

//     if (!city) {
//       setError("Please enter a city name.");
//       setWeather(null);
//       return;
//     }

//     try {
//       setError("");
//       const response = await axios.get(
//         `https://api.weatherapi.com/v1/current.json?key=f176372cce4f4c67a34121425261509&q=${encodeURIComponent(city)}`
//       );

//       console.log("City entered:", city);
//       console.log("City returned:", response.data.location.name);
//       setWeather(response.data);
//     } catch (error) {
//       setWeather(null);
//       setError("Weather not found. Please check the city name.");
//     }
//   };

//   return (
//     <>
//       <h1>React + Weather App</h1>

//       <form onSubmit={getWeather}>
//         <input
//           type="text"
//           name="city"
//           placeholder="Enter city name"
//           required
//         />
//         <button type="submit">Search</button>
//       </form>

//       {error && <p>{error}</p>}

//       {weather && (
//         <div>
//           <h2>{weather.location.name}</h2>
//           <p>{weather.location.country}</p>
//           <p>{weather.current.temp_c} °C</p>
//           <p>{weather.current.condition.text}</p>
//         </div>
//       )}
//     </>
//   );
// }

// export default App;