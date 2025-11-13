import React, { useState } from "react";
import WeatherCard from "./components/WeatherCard";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "ff97df8610051c6a5dfab2af4693be28";

  const fetchWeather = async () => {
    if (!city) {
      setError("⚠️ Please enter a city name!");
      return;
    }

    setError("");
    setLoading(true);
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        setError("❌ City not found. Try again!");
      }
    } catch (err) {
      setError("⚠️ Network error while fetching weather data.");
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") fetchWeather();
  };

  return (
    <div className="app">
      <h1 className="title">🌤 Realtime Weather Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={fetchWeather}>Search</button>
      </div>

      {error && <ErrorMessage message={error} />}
      {loading && <p className="loading">🌍 Fetching weather...</p>}
      {weather && !error && <WeatherCard data={weather} />}
    </div>
  );
};

export default App;
