import axios from 'axios';
const API_KEY = process.env.REACT_APP_API_KEY;

export const fetchCurrentWeather = (city, unit = 'metric') => {
  return axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`);
};

export const fetchForecast = (city, unit = 'metric') => {
  return axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${unit}`);
};