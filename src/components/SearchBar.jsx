import React, { useState } from 'react';

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
    setCity('');
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <div>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name..."
          className="search-input"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="search-button"
      >
        {loading ? 'Searching...' : 'Get Weather'}
      </button>
    </form>
  );
};

export default SearchBar;
