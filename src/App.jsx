import React, { useState } from 'react';
import Weather from './components/Weather';
import './App.css';

/**
 * Main App Component
 * Manages the global layout and holds the dynamic weather theme class state.
 * The background gradient transitions smoothly based on the icon code returned by OpenWeatherMap.
 */
function App() {
  // Theme state representing the current weather state:
  // 'clear', 'clouds', 'rain', 'snow', 'mist', or 'default'
  const [theme, setTheme] = useState('default');

  // Callback passed to Weather component to update the application background theme
  const handleWeatherChange = (iconCode) => {
    if (!iconCode) {
      setTheme('default');
      return;
    }

    const code = iconCode.slice(0, 2);
    switch (code) {
      case '01': // Clear Sky
        setTheme('clear');
        break;
      case '02': // Few clouds
      case '03': // Scattered clouds
      case '04': // Broken clouds / Overcast
        setTheme('clouds');
        break;
      case '09': // Shower rain
      case '10': // Rain
      case '11': // Thunderstorm
        setTheme('rain');
        break;
      case '13': // Snow
        setTheme('snow');
        break;
      case '50': // Mist / Haze / Fog
        setTheme('mist');
        break;
      default:
        setTheme('default');
    }
  };

  return (
    // Dynamic theme class determines the background gradient in App.css
    <div className={`app-container theme-${theme}`}>
      <main className="main-content">
        <header className="app-header">
          <div className="logo-area">
            <span className="logo-icon">⛅</span>
            <h1 className="logo-text">Skyflow</h1>
          </div>
          <p className="app-tagline">Real-time Weather Dashboard</p>
        </header>

        {/* The main weather component */}
        <Weather onWeatherChange={handleWeatherChange} />
        
        <footer className="app-footer">
          <p>© {new Date().getFullYear()} Skyflow Weather. Made with React & Vite.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
