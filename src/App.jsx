import React, { useEffect, useState } from "react";
import "./App.css";

const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Haze: "🌫️",
  Fog: "🌫️",
  Smoke: "🌫️",
  Dust: "🌪️",
  Tornado: "🌪️",
};

const App = () => {
  const apiKey = "a6ab1c37c2ae395862f8ebb7efb55917";
  const [city, setCity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("bangkok");

  const fetchWeather = (cityName) => {
    setLoading(true);
    setError(null);
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`;
    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(
            res.status === 404
              ? "City not found. Please try another name."
              : `HTTP error! status: ${res.status}`
          );
        }
        return res.json();
      })
      .then((data) => {
        if (data.cod && data.cod !== 200) {
          throw new Error(data.message || "Failed to fetch weather data");
        }
        setCity(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchWeather(searchQuery);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchWeather(searchQuery.trim());
    }
  };

  const kelvinToCelsius = (kelvin) => {
    if (kelvin === undefined || kelvin === null) return "--";
    return (kelvin - 273.15).toFixed();
  };

  const getWeatherIcon = (main) => {
    return weatherIcons[main] || "🌤️";
  };

  const getFormattedDate = () => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getFormattedTime = () => {
    return new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="app">
      <div className="bg-blob bg-blob--1" aria-hidden="true"></div>
      <div className="bg-blob bg-blob--2" aria-hidden="true"></div>
      <div className="bg-blob bg-blob--3" aria-hidden="true"></div>

      <main className="container">
        <form className="search-bar" onSubmit={handleSearch} id="search-form">
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            id="city-search-input"
            type="text"
            className="search-input"
            placeholder="Search city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="search-btn" id="search-btn">
            Search
          </button>
        </form>

        {loading && (
          <div className="state-message fade-in">
            <div className="spinner" aria-label="Loading"></div>
            <p className="state-text">Fetching weather data...</p>
          </div>
        )}

        {error && (
          <div className="state-message fade-in">
            <span className="error-icon">⚠️</span>
            <p className="state-text state-text--error">{error}</p>
            <button
              className="retry-btn"
              onClick={() => fetchWeather(searchQuery.trim() || "New York")}
              id="retry-btn"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && city && (
          <div className="card fade-in" id="weather-card">
            <div className="card__header">
              <div className="card__location">
                <h1 className="card__city" id="city-name">
                  {city.name}
                </h1>
                <span className="card__country">{city.sys?.country}</span>
              </div>
              <p className="card__date">{getFormattedDate()}</p>
              <p className="card__time">{getFormattedTime()}</p>
            </div>

            <div className="card__temp-section">
              <span className="card__weather-icon" aria-hidden="true">
                {getWeatherIcon(city.weather?.[0]?.main)}
              </span>
              <div className="card__temp-info">
                <h2 className="card__temp" id="main-temp">
                  {kelvinToCelsius(city.main?.temp)}
                  <span className="card__temp-unit">°C</span>
                </h2>
                <p className="card__condition">
                  {city.weather?.[0]?.description}
                </p>
                <p className="card__feels-like">
                  Feels like {kelvinToCelsius(city.main?.feels_like)}°C
                </p>
              </div>
            </div>

            <div className="card__minmax">
              <div className="card__minmax-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="18 15 12 9 6 15" />
                </svg>
                <span>{kelvinToCelsius(city.main?.temp_max)}°C</span>
                <small>High</small>
              </div>
              <div className="card__minmax-divider"></div>
              <div className="card__minmax-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
                <span>{kelvinToCelsius(city.main?.temp_min)}°C</span>
                <small>Low</small>
              </div>
            </div>

            <div className="card__details">
              <div className="detail" id="detail-humidity">
                <div className="detail__icon">💧</div>
                <div className="detail__info">
                  <span className="detail__value">
                    {city.main?.humidity}%
                  </span>
                  <span className="detail__label">Humidity</span>
                </div>
              </div>
              <div className="detail" id="detail-wind">
                <div className="detail__icon">💨</div>
                <div className="detail__info">
                  <span className="detail__value">
                    {city.wind?.speed} m/s
                  </span>
                  <span className="detail__label">Wind</span>
                </div>
              </div>
              <div className="detail" id="detail-pressure">
                <div className="detail__icon">🌡️</div>
                <div className="detail__info">
                  <span className="detail__value">
                    {city.main?.pressure} hPa
                  </span>
                  <span className="detail__label">Pressure</span>
                </div>
              </div>
              <div className="detail" id="detail-visibility">
                <div className="detail__icon">👁️</div>
                <div className="detail__info">
                  <span className="detail__value">
                    {city.visibility
                      ? (city.visibility / 1000).toFixed(1) + " km"
                      : "--"}
                  </span>
                  <span className="detail__label">Visibility</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
