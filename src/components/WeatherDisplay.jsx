import WeatherIcon from './WeatherIcon.jsx';
import WeatherDetails from './WeatherDetails.jsx';

const WeatherDisplay = ({ weather }) => {
  return (
    <div className="weather-display">
      {/* Main Weather Info */}
      <div className="weather-main">
        <h2 className="city-name">
          {weather.location.name}, {weather.location.country}
        </h2>
        <div className="weather-icon-container">
          <WeatherIcon condition={weather.current.condition.text} />
        </div>
        <p className="temperature">
          {Math.round(weather.current.temp_c)}°C
        </p>
        <p className="weather-condition">
          {weather.current.condition.text}
        </p>
      </div>

      {/* Weather Details Grid */}
      <WeatherDetails weather={weather} />

      {/* Feels Like Temperature */}
      <div className="feels-like">
        <p className="feels-like-label">Feels like</p>
        <p className="feels-like-value">
          {Math.round(weather.current.feelslike_c)}°C
        </p>
      </div>
    </div>
  );
};

export default WeatherDisplay;
