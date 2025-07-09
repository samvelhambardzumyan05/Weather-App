import React, { useState } from 'react';
import "./Forecast.css"
function Forecast({ forecast, unit }) {
    const [selectedDate, setSelectedDate] = useState(null);

    const groupedByDay = forecast.list.reduce((acc, item) => {
        const date = item.dt_txt.split(' ')[0];
        if (!acc[date]) acc[date] = [];
        acc[date].push(item);
        return acc;
    }, {});

    const dates = Object.keys(groupedByDay);
    const currentDay = selectedDate || dates[0];

    return (
        <div>
            <div className='forecastTimes'>
                {groupedByDay[currentDay].map((item, idx) => (
                    <div key={idx}>
                        <p>{item.dt_txt}</p>
                        <img
                            src={`http://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                            alt={item.weather[0].description}
                        />
                        <p>{item.main.temp}°{unit === 'metric' ? 'C' : 'F'}</p>
                    </div>
                ))}
            </div>
            <div className='forecastDates'>
                {dates.map(date => {
                    const items = groupedByDay[date];
                    const middayItem = items.find(item => item.dt_txt.includes('12:00:00')) || items[Math.floor(items.length / 2)];
                    return (
                        <button key={date} onClick={() => setSelectedDate(date)}>
                            <p>{new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                            <img
                                src={`http://openweathermap.org/img/wn/${middayItem.weather[0].icon}@2x.png`}
                                alt={middayItem.weather[0].description}
                                width={50}
                            />
                            <p>{Math.round(middayItem.main.temp)}°{unit === 'metric' ? 'C' : 'F'}</p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

export default Forecast;