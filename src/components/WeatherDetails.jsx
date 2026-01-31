import { Droplets, Wind, Gauge, Eye } from 'lucide-react';

const WeatherDetails = ({ weather }) => {
  const details = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${weather.current.humidity}%`
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: `${weather.current.wind_kph} km/h`
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${weather.current.pressure_mb} mb`
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: `${weather.current.vis_km} km`
    }
  ];

  return (
    <div className="details-grid">
      {details.map((detail, index) => (
        <div key={index} className="detail-card">
          <div className="detail-header">
            <detail.icon size={20} />
            <span className="detail-label">{detail.label}</span>
          </div>
          <p className="detail-value">
            {detail.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default WeatherDetails;
