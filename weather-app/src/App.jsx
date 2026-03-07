import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date()); // Live time state

  const apiKey = "2e92101dbcf88fa9ff91f9c0bbbfb3bc"; // Your OpenWeather API key

  // Update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Fetch weather data
  const getWeather = async () => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
      );
      const data = await response.json();

      if (data.cod === "404") {
        alert("City not found!");
        setWeather(null);
        return;
      }

      const allForecast = data.list;
      const today = allForecast[0]; // first reading as today
      const futureForecast = allForecast
        .filter((item) => item.dt_txt.includes("12:00:00"))
        .slice(0, 4); // next 4 days at 12:00 PM

      const dailyForecast = [today, ...futureForecast];
      setWeather({ city: data.city, daily: dailyForecast });
    } catch (error) {
      console.error("Error fetching weather:", error);
      alert("Failed to fetch weather data. Try again later.");
    }
  };

  return (
    <div className="container">
      {/* Live Date & Time at the top */}
      <div className="date-time">
        {currentTime.toLocaleDateString()} | {currentTime.toLocaleTimeString()}
      </div>

       {/* App Logo */}
  <img
    src="https://openweathermap.org/img/wn/01d@2x.png"
    alt="Weather App Logo"
    className="App-logo"
  />

      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter city"
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Search</button>

      {weather && weather.daily && (
        <div className="weather-card">
          <h2>{weather.city.name}</h2>
          <div className="forecast">
            {weather.daily.map((day, index) => (
              <div
                key={index}
                className={`forecast-day ${index === 0 ? "today" : ""}`}
              >
                <p>
                  {index === 0
                    ? "Today"
                    : new Date(day.dt_txt).toLocaleDateString()}
                </p>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`}
                  alt={day.weather[0].description}
                />
                <p>{day.main.temp} °C</p>
                <p>{day.weather[0].description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;