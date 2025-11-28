import { useState } from 'react';

function SearchBar({ placeholder = 'Search…', onSearch }) {
  const [value, setValue] = useState('');

  const handleChange = e => {
    const next = e.target.value;
    setValue(next);
    onSearch?.(next);
  };

  return (
    <div className="search-bar">
      <input
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
      />
    </div>
  );
}

export default SearchBar;
