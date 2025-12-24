import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [current, setCurrent] = useState(null);
  const [hourly, setHourly] = useState([]);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = () => {
    if (city.trim() === "") {
      setError("Please enter a city name");
      setCurrent(null);
      setHourly([]);
      return;
    }

    const cleanCity = encodeURIComponent(city.trim());

    // CURRENT WEATHER
    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cleanCity}&units=metric&appid=${API_KEY}`
    )
      .then((res) => res.json())
      .then((res) => {
        if (res.cod !== 200) {
          setError("City not found");
          setCurrent(null);
        } else {
          setCurrent(res);
          setError("");
        }
      });

    // HOURLY FORECAST
    fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${cleanCity}&units=metric&appid=${API_KEY}`
    )
      .then((res) => res.json())
      .then((res) => {
        setHourly(res.list.slice(0, 8));
      });
  };

  const getEmoji = (condition) => {
    if (condition === "Rain") return "🌧️";
    if (condition === "Clouds") return "☁️";
    if (condition === "Clear") return "☀️";
    if (condition === "Snow") return "❄️";
    return "🌤️";
  };

  return (
    <div style={darkMode ? styles.darkPage : styles.lightPage}>
      {/* HEADER */}
      <div style={styles.topBar}>
        <h1>Weather Dashboard</h1>
        <button
          style={styles.modeBtn}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div style={styles.desktopLayout}>
        {/* LEFT PANEL */}
        <div style={darkMode ? styles.darkPanel : styles.lightPanel}>
          <h2>Search City</h2>

          <input
            style={styles.input}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
          />

          <button style={styles.searchBtn} onClick={getWeather}>
            Get Weather
          </button>

          {error && <p style={styles.error}>{error}</p>}

          {current && (
            <>
              <div style={styles.emoji}>
                {getEmoji(current.weather[0].main)}
              </div>
              <h1>{current.main.temp}°C</h1>
              <p>{current.weather[0].description}</p>
              <p style={{ opacity: 0.7 }}>{current.name}</p>
            </>
          )}
        </div>

        {/* RIGHT PANEL */}
        <div style={darkMode ? styles.darkPanel : styles.lightPanel}>
          <h2>Hourly Forecast</h2>

          {hourly.length === 0 && (
            <p style={{ opacity: 0.7 }}>
              Search a city to see forecast
            </p>
          )}

          <div style={styles.hourlyGrid}>
            {hourly.map((h, index) => (
              <div
                key={index}
                style={darkMode ? styles.darkHour : styles.lightHour}
              >
                <p>{h.dt_txt.split(" ")[1].slice(0, 5)}</p>
                <div style={{ fontSize: "24px" }}>
                  {getEmoji(h.weather[0].main)}
                </div>
                <p>{h.main.temp}°C</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const styles = {
  darkPage: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "white",
    fontFamily: "Segoe UI, Arial",
    padding: "30px",
  },

  lightPage: {
    minHeight: "100vh",
    background: "#f4f7fb",
    color: "#000",
    fontFamily: "Segoe UI, Arial",
    padding: "30px",
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
  },

  modeBtn: {
    padding: "8px 14px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },

  desktopLayout: {
    display: "grid",
    gridTemplateColumns: "1fr 2fr",
    gap: "30px",
  },

  darkPanel: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(10px)",
    borderRadius: "15px",
    padding: "25px",
  },

  lightPanel: {
    background: "#ffffff",
    borderRadius: "15px",
    padding: "25px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "6px",
    border: "none",
  },

  searchBtn: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },

  error: {
    color: "red",
    marginTop: "10px",
  },

  emoji: {
    fontSize: "70px",
    marginTop: "15px",
  },

  hourlyGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px",
    marginTop: "15px",
  },

  darkHour: {
    background: "rgba(255,255,255,0.25)",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
  },

  lightHour: {
    background: "#f1f1f1",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
  },
};

export default App;
