import { useState } from 'react';

export default function CollectionSelector({ label, onChange }) {
  const [collection, setCollection] = useState('haunted'); 

  const handleChange = (e) => {
    setCollection(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div>
      <label>{label}</label>
      <select value={collection} onChange={handleChange}>
        <option value="haunted">Haunted Places</option>
        <option value="ufo">UFO Sightings</option>
      </select>
    </div>
  );
}
