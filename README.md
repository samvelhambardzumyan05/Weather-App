# Weather App

A React app that shows the current weather and a 5-day forecast for any city, using the OpenWeatherMap API.

**Live demo:** _coming soon_

## Features

- Search any city (opens on Yerevan by default)
- Current conditions: city, weather icon, description and temperature
- 5-day forecast grouped by day; click a day to see its 3-hour forecast
- Switch between °C and °F; data is fetched again in the chosen unit
- Clear message when a city is not found

## Tech stack

React 17 (hooks), Axios, OpenWeatherMap API (`/weather` and `/forecast`), CSS, Create React App

## Run locally

1. Get a free API key at [openweathermap.org](https://openweathermap.org/api).
2. Clone and install:

   ```bash
   git clone https://github.com/samvelhambardzumyan05/Weather-App.git
   cd Weather-App
   npm install
   ```

3. Create a `.env` file in the project folder:

   ```
   REACT_APP_API_KEY=your_api_key_here
   ```

4. Start the app:

   ```bash
   npm start
   ```

   It opens at http://localhost:3000.

## Project structure

```
src/services/weatherApi.js        API calls (current weather and forecast)
src/components/SearchBar.jsx      City search
src/components/WeatherCard.jsx    Current weather
src/components/Forecast.jsx       5-day forecast grouped by day
src/components/TemperatureToggle.jsx  °C / °F switch
```

## Author

**Samvel Hambardzumyan** · [Portfolio](https://portfolio-samvel-hambardzumyan.netlify.app) · [LinkedIn](https://www.linkedin.com/in/samvel-hambardzumyan-349266222)
