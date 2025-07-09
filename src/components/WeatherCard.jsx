import React from 'react';
import "./WeatherCard.css"
function WeatherCard({ weather, unit }) {
  const iconUrl = `http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`;

  return (
    <div className='mainWeather'>
      <h2>{weather.name}</h2>
      <img src={iconUrl} alt={weather.weather[0].description} className='mainImg'/>
      <p>{weather.weather[0].main}</p>
      <p>Temp: {weather.main.temp}°{unit === 'metric' ? 'C' : 'F'}</p>
    </div>
  );
}

export default WeatherCard;