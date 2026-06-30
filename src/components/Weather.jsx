import React, { useState, useEffect, useCallback } from 'react';

// Custom high-quality SVG icons to give the app a premium look and feel.
// These map OpenWeatherMap icon codes to modern responsive vectors.
const WeatherIcon = ({ iconCode }) => {
  if (!iconCode) return null;
  const isNight = iconCode.endsWith('n');
  const code = iconCode.slice(0, 2);

  switch (code) {
    case '01': // Clear Sky (Sun / Moon)
      return isNight ? (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="rgba(96, 165, 250, 0.15)" stroke="#60a5fa" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ) : (
        <svg className="weather-svg animated-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b"/>
          <line x1="12" y1="1" x2="12" y2="3" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="12" y1="21" x2="12" y2="23" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="1" y1="12" x2="3" y2="12" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="21" y1="12" x2="23" y2="12" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" stroke="#f59e0b" strokeLinecap="round"/>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" stroke="#f59e0b" strokeLinecap="round"/>
        </svg>
      );
    case '02': // Few Clouds (Sun + Cloud / Moon + Cloud)
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41" stroke="#f59e0b" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="3" fill="rgba(245, 158, 11, 0.2)" stroke="#f59e0b"/>
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 15.25" fill="rgba(255, 255, 255, 0.1)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
    case '03': // Scattered Clouds
    case '04': // Broken/Overcast Clouds
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 15.25" fill="rgba(255, 255, 255, 0.15)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 19.58A3 3 0 0 0 14.8 14h-.76A4.8 4.8 0 1 0 6.4 18.25" fill="rgba(255, 255, 255, 0.05)" stroke="#cbd5e1" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translate(3px, -2px) scale(0.8)' }}/>
        </svg>
      );
    case '09': // Shower Rain
    case '10': // Rain
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 15.25" fill="rgba(255, 255, 255, 0.1)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round"/>
          <line x1="8" y1="19" x2="6" y2="22" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round"/>
          <line x1="12" y1="19" x2="10" y2="22" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round"/>
          <line x1="16" y1="19" x2="14" y2="22" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      );
    case '11': // Thunderstorm
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 15.25" fill="rgba(255, 255, 255, 0.1)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round"/>
          <polygon points="13 18 9 23 11 23 9 27 15 21 12 21 13 18" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translate(1px, -1px)' }}/>
        </svg>
      );
    case '13': // Snow
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 15.25" fill="rgba(255, 255, 255, 0.1)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="8" cy="20" r="1.2" fill="#93c5fd" stroke="#93c5fd"/>
          <circle cx="12" cy="21" r="1.2" fill="#93c5fd" stroke="#93c5fd"/>
          <circle cx="16" cy="20" r="1.2" fill="#93c5fd" stroke="#93c5fd"/>
          <circle cx="10" cy="23" r="1.2" fill="#93c5fd" stroke="#93c5fd"/>
          <circle cx="14" cy="23" r="1.2" fill="#93c5fd" stroke="#93c5fd"/>
        </svg>
      );
    case '50': // Haze / Fog / Mist
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="4" y1="8" x2="20" y2="8" stroke="#e2e8f0" strokeLinecap="round"/>
          <line x1="6" y1="12" x2="18" y2="12" stroke="#cbd5e1" strokeLinecap="round"/>
          <line x1="5" y1="16" x2="19" y2="16" stroke="#94a3b8" strokeLinecap="round"/>
          <line x1="8" y1="20" x2="16" y2="20" stroke="#64748b" strokeLinecap="round"/>
        </svg>
      );
    default:
      return (
        <svg className="weather-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 15.25" fill="rgba(255, 255, 255, 0.1)" stroke="#ffffff" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      );
  }
};

const Weather = ({ onWeatherChange }) => {
  // State variables for application configurations
  const [apiKey, setApiKey] = useState(() => {
    // Read from environment variable first, then fallback to localStorage
    return import.meta.env.VITE_OPENWEATHER_API_KEY || localStorage.getItem('openweather_api_key') || '';
  });
  
  const [newKeyInput, setNewKeyInput] = useState('');
  const [cityInput, setCityInput] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState('London');
  const [isDemoMode, setIsDemoMode] = useState(() => {
    return localStorage.getItem('weather_demo_mode') === 'true';
  });

  // Mock weather data repository for Demo Mode simulation
  const getMockWeatherData = (city) => {
    const cleanCity = city.toLowerCase().trim();
    const mockCities = {
      london: {
        name: "London",
        sys: { country: "GB" },
        main: { temp: 14, feels_like: 13, humidity: 82, pressure: 1014 },
        wind: { speed: 6.2 },
        weather: [{ icon: "10d", description: "moderate rain" }]
      },
      paris: {
        name: "Paris",
        sys: { country: "FR" },
        main: { temp: 24, feels_like: 24, humidity: 48, pressure: 1016 },
        wind: { speed: 3.5 },
        weather: [{ icon: "01d", description: "clear sky" }]
      },
      tokyo: {
        name: "Tokyo",
        sys: { country: "JP" },
        main: { temp: 20, feels_like: 20, humidity: 65, pressure: 1012 },
        wind: { speed: 4.1 },
        weather: [{ icon: "02d", description: "few clouds" }]
      },
      newyork: {
        name: "New York",
        sys: { country: "US" },
        main: { temp: 27, feels_like: 29, humidity: 70, pressure: 1008 },
        wind: { speed: 5.4 },
        weather: [{ icon: "04d", description: "overcast clouds" }]
      },
      "new york": {
        name: "New York",
        sys: { country: "US" },
        main: { temp: 27, feels_like: 29, humidity: 70, pressure: 1008 },
        wind: { speed: 5.4 },
        weather: [{ icon: "04d", description: "overcast clouds" }]
      },
      sydney: {
        name: "Sydney",
        sys: { country: "AU" },
        main: { temp: 18, feels_like: 17, humidity: 55, pressure: 1020 },
        wind: { speed: 4.8 },
        weather: [{ icon: "01n", description: "clear sky" }]
      },
      moscow: {
        name: "Moscow",
        sys: { country: "RU" },
        main: { temp: -3, feels_like: -8, humidity: 88, pressure: 1005 },
        wind: { speed: 5.0 },
        weather: [{ icon: "13d", description: "light snow" }]
      }
    };

    if (mockCities[cleanCity]) {
      return mockCities[cleanCity];
    }

    // Dynamic generator for arbitrary queries
    const conditions = [
      { icon: "01d", description: "clear sky", tempRange: [22, 32] },
      { icon: "03d", description: "scattered clouds", tempRange: [15, 23] },
      { icon: "10d", description: "light rain", tempRange: [10, 18] },
      { icon: "13d", description: "snowy wind", tempRange: [-5, 2] },
      { icon: "50d", description: "misty morning", tempRange: [8, 14] }
    ];

    const charSum = city.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    const selected = conditions[charSum % conditions.length];
    const minTemp = selected.tempRange[0];
    const maxTemp = selected.tempRange[1];
    const temp = Math.floor(Math.random() * (maxTemp - minTemp + 1)) + minTemp;

    return {
      name: city.charAt(0).toUpperCase() + city.slice(1),
      sys: { country: "DEMO" },
      main: {
        temp: temp,
        feels_like: temp - 2,
        humidity: Math.floor(Math.random() * 40) + 50,
        pressure: Math.floor(Math.random() * 20) + 1000
      },
      wind: { speed: parseFloat((Math.random() * 8 + 1).toFixed(1)) },
      weather: [{ icon: selected.icon, description: selected.description }]
    };
  };

  // Fetch weather data from OpenWeatherMap API or intercept for Demo Mode
  const fetchWeather = useCallback(async (city) => {
    if (!apiKey && !isDemoMode) return;

    setLoading(true);
    setError(null);

    // Bypassing real network request if Demo Mode is active
    if (isDemoMode) {
      setTimeout(() => {
        const mockData = getMockWeatherData(city);
        setWeatherData(mockData);
        if (onWeatherChange && mockData.weather && mockData.weather[0]) {
          onWeatherChange(mockData.weather[0].icon);
        }
        setLoading(false);
      }, 700); // 700ms simulation lag for premium loading skeleton feedback
      return;
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`City "${city}" not found. Please verify the spelling.`);
        } else if (response.status === 401) {
          throw new Error('Invalid API Key. Please verify your configured OpenWeatherMap key.');
        } else {
          throw new Error('Failed to retrieve weather data. Please try again.');
        }
      }

      const data = await response.json();
      setWeatherData(data);

      if (onWeatherChange && data.weather && data.weather[0]) {
        onWeatherChange(data.weather[0].icon);
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [apiKey, isDemoMode, onWeatherChange]);

  // Load default city on mount if authorized or in demo mode
  useEffect(() => {
    if (apiKey || isDemoMode) {
      fetchWeather(currentCity);
    }
  }, [apiKey, isDemoMode, fetchWeather, currentCity]);

  // Handle Search Forms
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = cityInput.trim();
    if (query) {
      setCurrentCity(query);
      fetchWeather(query);
    }
  };

  // Enable Demo Mode
  const handleEnableDemoMode = () => {
    localStorage.setItem('weather_demo_mode', 'true');
    setIsDemoMode(true);
    setError(null);
    setCurrentCity('London');
  };

  // Switch from Demo back to Real API config
  const handleDisableDemoMode = () => {
    localStorage.removeItem('weather_demo_mode');
    setIsDemoMode(false);
    setWeatherData(null);
    if (!apiKey) {
      setNewKeyInput('');
    }
  };

  // Handle API Key Configuration
  const handleApiKeySubmit = (e) => {
    e.preventDefault();
    const cleanKey = newKeyInput.trim();
    if (cleanKey) {
      localStorage.setItem('openweather_api_key', cleanKey);
      localStorage.removeItem('weather_demo_mode');
      setIsDemoMode(false);
      setApiKey(cleanKey);
      setError(null);
    }
  };

  // Reset Saved Key
  const handleResetApiKey = () => {
    localStorage.removeItem('openweather_api_key');
    localStorage.removeItem('weather_demo_mode');
    setIsDemoMode(false);
    setApiKey(import.meta.env.VITE_OPENWEATHER_API_KEY || '');
    setWeatherData(null);
    setNewKeyInput('');
    setError(null);
  };

  // Render Setup Panel if no API key is set and Demo Mode is inactive
  if (!apiKey && !isDemoMode) {
    return (
      <div className="weather-card glass-panel animation-fade-in">
        <div className="card-header">
          <h2>Setup Required</h2>
          <p className="subtitle">Configure OpenWeatherMap API Access</p>
        </div>

        <div className="setup-body">
          <p className="instruction">
            This app retrieves weather conditions using the <strong>OpenWeatherMap API</strong>.
          </p>
          <ol className="setup-steps">
            <li>Register at <a href="https://openweathermap.org/" target="_blank" rel="noopener noreferrer">openweathermap.org</a> to retrieve a free API Key.</li>
            <li>Paste your key in the form below to connect:</li>
          </ol>

          <form onSubmit={handleApiKeySubmit} className="key-setup-form">
            <input
              type="text"
              placeholder="Paste OpenWeatherMap API Key..."
              value={newKeyInput}
              onChange={(e) => setNewKeyInput(e.target.value)}
              className="glass-input text-center"
              required
            />
            <button type="submit" className="glow-btn">
              Activate Key
            </button>
          </form>

          <div className="divider-container">
            <span className="divider-line"></span>
            <span className="divider-text">OR</span>
            <span className="divider-line"></span>
          </div>

          <button onClick={handleEnableDemoMode} className="demo-btn">
            ✨ Run Demo Simulator (No API Key Required)
          </button>
        </div>

        <div className="card-footer">
          <small>Keys are securely cached in your local browser storage.</small>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-wrapper">
      {/* Top Controls Overlay */}
      <div className="key-settings">
        {isDemoMode ? (
          <button onClick={handleDisableDemoMode} className="mini-text-btn demo-active-badge">
            ✨ Simulated Demo Active — Setup Key
          </button>
        ) : (
          <button onClick={handleResetApiKey} className="mini-text-btn" title="Reset OpenWeatherMap API Key">
            ⚙️ Reset API Key
          </button>
        )}
      </div>

      {/* Search Bar Input */}
      <form onSubmit={handleSearchSubmit} className="search-bar-form">
        <div className="search-input-container">
          <input
            type="text"
            placeholder={isDemoMode ? "Try 'Paris', 'Tokyo', 'Moscow', 'Sydney'..." : "Search city (e.g. Paris, Tokyo, London)..."}
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            className="glass-input"
            disabled={loading}
          />
          <button type="submit" className="search-btn" aria-label="Search weather" disabled={loading}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="search-icon">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </button>
        </div>
      </form>

      {/* Loading Skeleton */}
      {loading && (
        <div className="weather-card glass-panel skeleton-loader">
          <div className="skeleton-line skeleton-title"></div>
          <div className="skeleton-circle"></div>
          <div className="skeleton-line skeleton-subtitle"></div>
          <div className="skeleton-grid">
            <div className="skeleton-item"></div>
            <div className="skeleton-item"></div>
            <div className="skeleton-item"></div>
            <div className="skeleton-item"></div>
          </div>
        </div>
      )}

      {/* Error Card */}
      {!loading && error && (
        <div className="weather-card glass-panel error-card animation-shake">
          <div className="error-icon-container">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="error-svg">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <h3>Weather Data Error</h3>
          <p>{error}</p>
          <div className="error-actions">
            <button onClick={() => fetchWeather(currentCity)} className="retry-btn">
              Try Again
            </button>
            <button onClick={handleResetApiKey} className="retry-btn reset-btn-error">
              Configure New Key
            </button>
            <button onClick={handleEnableDemoMode} className="retry-btn demo-btn-error">
              Start Demo Mode
            </button>
          </div>
        </div>
      )}

      {/* Main Weather Data Display */}
      {!loading && !error && weatherData && (
        <div className="weather-card glass-panel animation-slide-up">
          {isDemoMode && (
            <div className="demo-strip">
              <span>SIMULATED WEATHER PREVIEW</span>
            </div>
          )}

          <div className="weather-header">
            <h1 className="city-name">{weatherData.name}, {weatherData.sys.country}</h1>
            <p className="local-date">
              {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
            </p>
          </div>

          <div className="weather-main">
            <div className="weather-visual">
              {/* Responsive SVG Icon */}
              <WeatherIcon iconCode={weatherData.weather[0].icon} />
              
              {/* Official Icon Badge */}
              <div className="official-icon-badge" title="Official OpenWeatherMap Icon">
                <img 
                  src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} 
                  alt={weatherData.weather[0].description}
                  className="official-icon"
                />
              </div>
            </div>

            <div className="weather-temp-container">
              <span className="temp-number">{Math.round(weatherData.main.temp)}</span>
              <span className="temp-unit">°C</span>
            </div>

            <p className="weather-condition">{weatherData.weather[0].description}</p>
          </div>

          <div className="weather-details-grid">
            {/* Humidity */}
            <div className="details-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2" className="icon-blue">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                </svg>
              </div>
              <div className="detail-info">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weatherData.main.humidity}%</span>
              </div>
            </div>

            {/* Wind Speed */}
            <div className="details-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" className="icon-green">
                  <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>
                </svg>
              </div>
              <div className="detail-info">
                <span className="detail-label">Wind Speed</span>
                <span className="detail-value">{weatherData.wind.speed} m/s</span>
              </div>
            </div>

            {/* Feels Like */}
            <div className="details-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fb7185" strokeWidth="2" className="icon-red">
                  <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                </svg>
              </div>
              <div className="detail-info">
                <span className="detail-label">Feels Like</span>
                <span className="detail-value">{Math.round(weatherData.main.feels_like)}°C</span>
              </div>
            </div>

            {/* Pressure */}
            <div className="details-item">
              <div className="detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="2" className="icon-orange">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <div className="detail-info">
                <span className="detail-label">Pressure</span>
                <span className="detail-value">{weatherData.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
