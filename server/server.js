import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());

const PORT = process.env.PORT || 8080; // Render assigns a port dynamically
const API_KEY = "ff97df8610051c6a5dfab2af4693be28";

app.get("/weather", async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: "City is required" });

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    // If OpenWeather returns error (like invalid city)
    if (data.cod !== 200) {
      return res.status(data.cod).json({ error: data.message });
    }

    res.json(data);
  } catch (err) {
    console.error("❌ Error fetching weather:", err);
    res.status(500).json({ error: "Error fetching weather data" });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
