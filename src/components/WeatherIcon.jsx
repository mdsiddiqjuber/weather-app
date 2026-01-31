import { Cloud, Sun, CloudRain, CloudSnow, CloudDrizzle, Wind, CloudFog } from 'lucide-react';

const WeatherIcon = ({ condition }) => {
  const conditionLower = condition.toLowerCase();

  const getIcon = () => {
    if (conditionLower.includes('sunny') || conditionLower.includes('clear')) {
      return <Sun size={96} />;
    } else if (conditionLower.includes('cloud') || conditionLower.includes('overcast')) {
      return <Cloud size={96} />;
    } else if (conditionLower.includes('rain') || conditionLower.includes('shower')) {
      return <CloudRain size={96} />;
    } else if (conditionLower.includes('drizzle')) {
      return <CloudDrizzle size={96} />;
    } else if (conditionLower.includes('snow') || conditionLower.includes('sleet') || conditionLower.includes('ice')) {
      return <CloudSnow size={96} />;
    } else if (conditionLower.includes('mist') || conditionLower.includes('fog') || conditionLower.includes('haze')) {
      return <CloudFog size={96} />;
    } else if (conditionLower.includes('thunder') || conditionLower.includes('storm')) {
      return <CloudRain size={96} />;
    } else {
      return <Cloud size={96} />;
    }
  };

  return <>{getIcon()}</>;
};

export default WeatherIcon;
