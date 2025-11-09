import { useState } from 'react';
import CollectionSelector from './CollectionSelector';
import SearchBar from './SearchBar';
import RadiusSlider from './RadiusSlider';
import CorrelationTable from './CorrelationTable';

export default function CorrelationView() {
  const [baseCollection, setBaseCollection] = useState('haunted');
  const [targetCollection, setTargetCollection] = useState('ufo');
  const [selectedBasePoint, setSelectedBasePoint] = useState(null);
  const [radius, setRadius] = useState(50);
  const [nearbyMatches, setNearbyMatches] = useState([]);

  const fetchNearby = async (point, radiusValue) => {
    try {
      const [lng, lat] = point.location.coordinates;
      const res = await fetch(
        `/api/correlation/nearby?baseCollection=${baseCollection}` +
        `&targetCollection=${targetCollection}` +
        `&lng=${lng}&lat=${lat}&radius=${radiusValue}`
      );
      const data = await res.json();
      setNearbyMatches(data.data);
    } catch (err) {
      console.error('Error fetching nearby locations:', err);
    }
  };

  const handleRadiusChange = (newRadius) => {
    setRadius(newRadius);
    if (selectedBasePoint?.location) {
      fetchNearby(selectedBasePoint, newRadius);
    }
  };

  const handleSelectPoint = (point) => {
    setSelectedBasePoint(point);
    if (point?.location) {
      fetchNearby(point, radius);
    }
  };

  return (
    <div>
      <h2>Correlation Explorer</h2>

      <CollectionSelector label="Base Collection:" onChange={setBaseCollection} />
      <CollectionSelector label="Target Collection:" onChange={setTargetCollection} />

      <SearchBar collection={baseCollection} onSelect={handleSelectPoint} />
      <RadiusSlider onChange={handleRadiusChange} />

      <CorrelationTable matches={nearbyMatches} />
    </div>
  );
}