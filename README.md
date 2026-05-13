# ⛅ Weather App

A modern, real-time weather application built with React and the OpenWeatherMap API. Features a premium glassmorphism UI with animated backgrounds, city search, and fully responsive design.

![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🔍 **City Search** — Look up weather for any city worldwide
- 🌡️ **Real-Time Data** — Current temperature, feels-like, high/low
- 💧 **Detailed Metrics** — Humidity, wind speed, pressure, visibility
- 🎨 **Glassmorphism UI** — Frosted-glass card with animated gradient blobs
- 📱 **Responsive** — Optimized for mobile, tablet, and desktop
- ⚡ **Loading & Error States** — Spinner animation and user-friendly error messages
- 🌤️ **Weather Icons** — Dynamic emoji icons based on conditions

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| [React](https://react.dev/) | UI library |
| [Vite](https://vite.dev/) | Build tool & dev server |
| [OpenWeatherMap API](https://openweathermap.org/api) | Weather data |
| [Inter Font](https://fonts.google.com/specimen/Inter) | Typography |
| Vanilla CSS | Styling with custom properties & glassmorphism |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm (comes with Node.js)
- An [OpenWeatherMap API key](https://openweathermap.org/appid) (free tier works)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/weather-api.git
   cd weather-api
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open in browser**

   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
weather-api/
├── index.html          # HTML entry point (loads Inter font)
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # Main component (search, fetch, render)
    ├── App.css         # All styles (design system, glassmorphism, responsive)
    ├── index.css
    └── assets/
```

## 🎨 Design

The app uses a **glassmorphism** design language with:

- **Dark gradient background** (`#0f0c29` → `#302b63` → `#24243e`)
- **Animated blobs** — three floating, blurred gradient circles
- **Frosted-glass card** — `backdrop-filter: blur(20px)` with semi-transparent borders
- **CSS custom properties** — centralized design tokens for easy theming
- **Fade-in animation** — content slides up on load

### Responsive Breakpoints

| Breakpoint | Target |
|------------|--------|
| `< 400px` | Small phones — stacked layout, reduced sizing |
| `≥ 768px` | Tablets — vertically centered card |
| `≥ 1200px` | Desktop — larger background blobs |

## 📡 API

This app uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/current).

**Endpoint:**

```
GET https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}
```

**Response data used:**

| Field | Description |
|-------|-------------|
| `name` | City name |
| `sys.country` | Country code |
| `main.temp` | Temperature (Kelvin → converted to °C) |
| `main.feels_like` | Feels-like temperature |
| `main.temp_min / temp_max` | Daily low / high |
| `main.humidity` | Humidity percentage |
| `main.pressure` | Atmospheric pressure (hPa) |
| `wind.speed` | Wind speed (m/s) |
| `visibility` | Visibility (meters → converted to km) |
| `weather[0].main` | Condition category (e.g. Clouds, Rain) |
| `weather[0].description` | Detailed description |

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
