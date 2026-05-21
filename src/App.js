import { useState } from "react";
import "./App.css"; //

const API_KEY = "e11392c2f5ffaaf12315aa00751afcaf";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

function getWeatherEmoji(conditionCode) {
  if (conditionCode >= 200 && conditionCode < 300) return "⛈️";   // Thunderstorm
  if (conditionCode >= 300 && conditionCode < 400) return "🌦️";   // Drizzle
  if (conditionCode >= 500 && conditionCode < 600) return "🌧️";   // Rain
  if (conditionCode >= 600 && conditionCode < 700) return "❄️";   // Snow
  if (conditionCode >= 700 && conditionCode < 800) return "🌫️";   // Atmosphere
  if (conditionCode === 800)                        return "☀️";   // Clear
  if (conditionCode > 800)                          return "☁️";   // Clouds
  return "🌡️";
}

function App() {
  const [city, setCity]       = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");

  const fetchWeather = async () => {
    const trimmed = city.trim();
    if (!trimmed) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `${API_URL}?q=${encodeURIComponent(trimmed)}&appid=${API_KEY}&units=metric`
      );

      if (response.status === 404) {
        setError("City not found. Please check the spelling and try again.");
        return;
      }

      if (!response.ok) {
        setError(`Something went wrong (${response.status}). Please try again.`);
        return;
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="app">

      <header className="app-header">
        <h1>Sky<em>cast</em></h1>
        <p>Real-time weather lookup</p>
        <p>Fender Cruz - BSIT-2A </p>
      </header>

      <div className="search-card">
        <div className="input-row">
          <input
            className="city-input"
            type="text"
            placeholder="Enter a city name…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="City name"
          />
          <button
            className="search-btn"
            onClick={fetchWeather}
            disabled={loading}
          >
            {loading ? "…" : "Search"}
          </button>
        </div>

        {loading && (
          <div className="status loading">
            <span className="spinner" />
            Fetching weather…
          </div>
        )}

        {!loading && error && (
          <div className="status error" role="alert">
            ✦ {error}
          </div>
        )}

        {!loading && weather && (
          <div className="weather-card">

            <div className="weather-location">
              <h2>{weather.name}</h2>
              <span className="country">{weather.sys.country}</span>
            </div>

            <div className="weather-main">
              <div className="weather-temp">
                {Math.round(weather.main.temp)}
                <sup>°C</sup>
              </div>
              <div className="weather-icon">
                {getWeatherEmoji(weather.weather[0].id)}
              </div>
            </div>

            <div className="weather-condition">
              {weather.weather[0].description}
            </div>

            <div className="weather-details">
              <div className="detail-chip">
                <span className="label">Feels like</span>
                <span className="value">{Math.round(weather.main.feels_like)}°</span>
              </div>
              <div className="detail-chip">
                <span className="label">Humidity</span>
                <span className="value">{weather.main.humidity}%</span>
              </div>
              <div className="detail-chip">
                <span className="label">Wind</span>
                <span className="value">{Math.round(weather.wind.speed)} m/s</span>
              </div>
            </div>

          </div>
        )}
      </div>

      <footer className="app-footer">
        Powered by <span>OpenWeatherMap</span> · ✦ Skycast
      </footer>

    </div>
  );
}

export default App;