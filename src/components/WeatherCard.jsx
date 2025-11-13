import React, { useState } from "react";
import "./WeatherCard.css";

const WeatherCard = ({ data }) => {
  const [hovered, setHovered] = useState(false);
  const { name, sys, main, weather, wind } = data;

  const getEmoji = (mainWeather) => {
    switch (mainWeather.toLowerCase()) {
      case "clear":
        return "☀️";
      case "clouds":
        return "☁️";
      case "rain":
        return "🌧";
      case "drizzle":
        return "🌦";
      case "thunderstorm":
        return "🌩";
      case "snow":
        return "🌨";
      case "mist":
      case "fog":
      case "haze":
        return "🌫";
      case "wind":
        return "🌪";
      default:
        return "🌈";
    }
  };

  const emoji = getEmoji(weather[0].main);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const paragraph = `
    The weather in ${name}, ${sys.country}, is currently ${weather[0].description} ${emoji}.
    It feels like ${Math.round(main.feels_like)}°C with a humidity of ${main.humidity}% 
    and wind blowing at ${wind.speed} m/s. The temperature ranges between 
    ${Math.round(main.temp_min)}°C and ${Math.round(main.temp_max)}°C. 
    The pressure is around ${main.pressure} hPa, and visibility extends up to ${(data.visibility / 1000).toFixed(1)} km.
    Sunrise occurs at ${formatTime(sys.sunrise)} and sunset around ${formatTime(sys.sunset)}.
  `;

  return (
    <div
      className={`weather-card ${hovered ? "hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h2>
        📍 {name}, {sys.country}
      </h2>
      <div className="weather-emoji">{emoji}</div>
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="condition">{weather[0].description}</p>

      <div className="details">
        <p>💧 Humidity: {main.humidity}%</p>
        <p>🌬 Wind: {wind.speed} m/s</p>
      </div>

      {/* Sliding Info Panel */}
      <div className="slide-details">
        <p>{paragraph}</p>
      </div>
    </div>
  );
};

export default WeatherCard;
