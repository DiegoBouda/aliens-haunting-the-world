import { useEffect, useState } from 'react';

export default function SearchBar({ collection, onSelect }) {
  const [search, setSearch] = useState('');
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState('');

  useEffect(() => {
    setSearch('');
    setOptions([]);
    setSelected('');
  }, [collection]);

  const handleSearch = async () => {
    if (search.length < 2) return;

    try {
      const res = await fetch(
        `/api/correlation?collection=${collection}&search=${encodeURIComponent(search)}`
      );
      const data = await res.json();
      setOptions(data);
    } catch (err) {
      console.error('Error searching locations:', err);
    }
  };

  const handleSelectChange = (e) => {
    const index = e.target.value;        
    const chosen = options[index];        
    setSelected(index);                    
    if (chosen) onSelect(chosen);          
  };

  return (
    <div className="search-container">
      <div className="search-input-group">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={`Search ${collection}...`}
        />
        <button className="search-button" onClick={handleSearch}>Search</button>
      </div>
      {options.length > 0 && 
        <div className="search-results">
          <label style={{ marginRight: '5px' }}>Select Result: </label>
          <select value={selected} onChange={handleSelectChange}>
            <option value="">Select</option>
            {options.map((opt, i) => 
              <option key={i} value={i}>
                {opt.city}, {opt.state} ({opt.location.coordinates[1].toFixed(3)}, 
                {opt.location.coordinates[0].toFixed(3)})
              </option>
            )}
          </select>
        </div>
      }
    </div>
  );
}