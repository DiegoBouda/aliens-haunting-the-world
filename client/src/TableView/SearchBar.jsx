import { useState } from 'react';

export default function SearchBar({ collection, onSelect }) {
  const [search, setSearch] = useState('');      
  const [options, setOptions] = useState([]);    
  const [selected, setSelected] = useState(null); 

  const handleSearch = async () => {
    if (search.length < 2) return;

    try {
      const res = await fetch(`/api/correlation?collection=${collection}&search=${search}`);
      const data = await res.json();
      setOptions(data);
    } catch (err) {
      console.error('Error searching locations:', err);
    }
  };

  const handleSelect = (opt) => {
    setSelected(opt);
    onSelect(opt); 
  };

  return (
    <div>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={`Search ${collection}`}
      />
      <button onClick={handleSearch}>Search</button>
      <ul>
        {options.map((opt) => 
          <li
            key={opt.city + opt.state}
            onClick={() => handleSelect(opt)}
            style={{ fontWeight: selected === opt ? 'bold' : 'normal' }}
          >
            {opt.city}, {opt.state}
          </li>
        )}
      </ul>
    </div>
  );
}