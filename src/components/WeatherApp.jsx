import React, { useState } from 'react';
import SearchBar from './SearchBar.jsx';
import WeatherDisplay from './WeatherDisplay.jsx';

const WeatherApp = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = import.meta.env.VITE_WEATHER_KEY;

  const fetchWeather = async (city) => {
    if (!city.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
      );
      
      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <div className="weather-card">
        <div className="card-inner">
          {/* Header */}
          <div className="header">
            <h1>Weather App</h1>
          </div>

          <div className="content">
            {/* Search Bar Component */}
            <SearchBar 
              onSearch={fetchWeather} 
              loading={loading} 
            />

            {/* Error Message */}
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            {/* Weather Display Component */}
            {weather && <WeatherDisplay weather={weather} />}
          </div>
        </div>

        {/* API Note */}
        <div className="api-note">
          <p>Powered by WeatherAPI.com</p>
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;
