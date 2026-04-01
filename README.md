# 🌦️ AR Weather

**AR Weather** is a modern, interactive weather application that provides real-time data, forecasts, air quality insights, and dynamic map layers.

Built with a focus on performance, clean UI, and real-world usability.

---

## 🚀 Features

* 🌡️ Real-time weather data (temperature, humidity, pressure)
* 🌧️ Precipitation probability & forecasts
* 💨 Wind speed and conditions
* 🌍 Interactive map (Leaflet)
* 🧭 Click anywhere to get weather data
* 🧪 Air Quality Index (AQI)
* 📅 Daily & hourly forecast
* 🎨 Modern UI (Glassmorphism + Tailwind)
* ⚡ Reactive state using Angular Signals

---

## 🗺️ Map Layers

Switch between different weather layers:

* 🌧️ **Precipitation**
* 🌡️ **Temperature**
* 💨 **Wind**

Powered by Open-Meteo tile layers (no API key required 🔥)

---

## 🛠️ Tech Stack

* **Angular (Standalone Components)**
* **TypeScript**
* **Leaflet**
* **TailwindCSS**
* **Open-Meteo API**
* **Signals (Reactive State)**

---

## 📦 Installation

```bash
git clone https://github.com/your-username/ar-weather.git
cd ar-weather
npm install
ng serve
```

---

## 🌐 Live Demo

👉 https://alejosv07.github.io/weather-app/weather/dashboard

---

## 📸 Preview

![AR Weather Preview](https://github.com/Alejosv07/weather-app/blob/main/preview.png)

---

## ⚙️ Environment

No API keys required.

Data sources:

* Open-Meteo (Weather + Air Quality)
* OpenStreetMap (Map tiles)

---

## 🧠 Architecture

* `WeatherService` → Handles API + state
* `MapService` → Controls Leaflet map + layers
* `MapBaseComponent` → Reusable map component
* UI components → Modular & reactive

---

## ✨ Future Improvements

* 📍 GPS location detection
* 📱 PWA (installable app)
* 🌙 Dark mode enhancements
* 📊 Charts (temperature / rain trends)
* 🛰️ Radar animation

---

## 👨‍💻 Author

**Alejandro Romero**

* 💼 Software Engineer
* 🌎 El Salvador

---

## 📄 License

MIT License
