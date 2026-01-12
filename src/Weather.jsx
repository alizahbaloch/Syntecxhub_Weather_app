import { useState } from "react";
import "./Weather.css"; // Make sure Weather.css is in the same folder

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
          city +
          "&units=metric&appid=2c9fd69b3fa2da1a8ef6cef8e45c18fe"
      );

      const json = await res.json();

      if (res.ok) {
        setData(json);
        setError(""); // clear previous error
      } else {
        setData(null);
        setError(json.message || "City not found");
      }
    } catch (err) {
      setData(null);
      setError("Network error. Please try again.");
    }
  };

  return (
    <div className="weather-container">
      <h1>🌦 Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Search</button>

      {/* Show error if any */}
      {error && <p className="weather-error">{error}</p>}

      {/* Show weather data if exists */}
      {data && data.main && (
        <div className="weather-info">
          <h2>{data.name}</h2>
          <p>Temperature: {data.main.temp}°C</p>
          <p>Condition: {data.weather[0].main}</p>
        </div>
      )}
    </div>
  );
}

export default Weather;