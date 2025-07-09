import React, { useState } from 'react';
import './SearchBar.css'
function SearchBar({ setCity }) {
  const [input, setInput] = useState('');

  const handleSearch = () => {
    if (input.trim()) {
      setCity(input);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSearch}>Search City</button>
    </div>
  );
}

export default SearchBar;