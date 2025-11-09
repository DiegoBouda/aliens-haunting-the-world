import { useState } from 'react';
import CollectionSelector from './CollectionSelector';
import SearchBar from './SearchBar';
import RadiusSlider from './RadiusSlider';
import CorrelationTable from './CorrelationTable';

export default function CorrelationView() {
  const [baseCollection, setBaseCollection] = useState('haunted');
  const [targetCollection, setTargetCollection] = useState('haunted');
  const [selectedBasePoint, setSelectedBasePoint] = useState(null);
  const [radius, setRadius] = useState(50);
  const [nearbyMatches, setNearbyMatches] = useState([]);
  const [displayCollection, setDisplayCollection] = useState('haunted'); 

  const fetchNearby = async () => {
    if (!selectedBasePoint?.location) return;

    try {
      const [lng, lat] = selectedBasePoint.location.coordinates;
      const res = await fetch(
        `/api/correlation/nearby?baseCollection=${baseCollection}` +
        `&targetCollection=${targetCollection}` +
        `&lng=${lng}&lat=${lat}&radius=${radius}`
      );
      const data = await res.json();
      setNearbyMatches(data.data);
      setDisplayCollection(targetCollection);
    } catch (err) {
      console.error('Error fetching nearby locations:', err);
    }
  };

  const handleSelectPoint = (point) => {
    setSelectedBasePoint(point);
  };

  const handleRadiusChange = (newRadius) => {
    setRadius(newRadius);
  };

  return (
    <div>
      <h2>Correlation Explorer</h2>

      <CollectionSelector label="Base Collection:" onChange={setBaseCollection} />
      <CollectionSelector label="Target Collection:" onChange={setTargetCollection} />

      <SearchBar collection={baseCollection} onSelect={handleSelectPoint} />
      <RadiusSlider value={radius} onChange={handleRadiusChange} />

      <button onClick={fetchNearby} disabled={!selectedBasePoint}>
        Find Nearby Matches
      </button>

      <CorrelationTable matches={nearbyMatches} collection={displayCollection}/>
    </div>
  );
}