import React, { useEffect, useState } from "react";
import { fetchCurrentWeather, fetchForecast } from "../src/services/weatherApi";
import SearchBar from "../src/components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Forecast from "../src/components/Forecast";
import TemperatureToggle from "../src/components/TemperatureToggle";

function App() {
  const [city, setCity] = useState("Yerevan");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [unit, setUnit] = useState("metric");
  const fetchData = async (cityName) => {
    try {
      const current = await fetchCurrentWeather(cityName, unit);
      const future = await fetchForecast(cityName, unit);
      setWeather(current.data);
      setForecast(future.data);
    } catch (error) {
      alert("City not found!");
    }
  };

  useEffect(() => {
    fetchData(city);
  }, [city, unit]);

  return (
    <div>
      <header>
        <SearchBar setCity={setCity} />
        <TemperatureToggle unit={unit} setUnit={setUnit} />
      </header>
      <main>
        {weather && <WeatherCard weather={weather} unit={unit} />}
        {forecast && <Forecast forecast={forecast} unit={unit} />}
      </main>
    </div>
  );
}

export default App;
