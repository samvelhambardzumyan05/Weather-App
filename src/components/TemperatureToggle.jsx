import React from 'react';
import './TemperatureToggle.css'; 
function TemperatureToggle({ unit, setUnit }) {
  return (
    <div>
      <button onClick={() => setUnit('metric')} disabled={unit === 'metric'} className='firstButton' >
        C
      </button>
      <button onClick={() => setUnit('imperial')} disabled={unit === 'imperial'} className='secondButton'>
        F
      </button>
    </div>
  );
}

export default TemperatureToggle;