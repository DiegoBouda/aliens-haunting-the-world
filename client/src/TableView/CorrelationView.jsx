import { useState } from 'react';
import CollectionSelector from './CollectionSelector';
import SearchBar from './SearchBar';
import RadiusSlider from './RadiusSlider';
import CorrelationTable from './CorrelationTable';
import './style/CorrelationView.css';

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
      setNearbyMatches(data);
      setDisplayCollection(targetCollection);
    } catch (err) {
      console.error('Error fetching nearby locations:', err);
    }
  };

  return (
    <div className="correlation-container">
      <h2 className="view-title">Correlation Explorer</h2>

      <div className="correlation-selectors">
        <CollectionSelector label="Base Collection:" value={baseCollection} 
          onChange={setBaseCollection} />
        <CollectionSelector label="Target Collection:" value={targetCollection} 
          onChange={setTargetCollection} />
      </div>

      <SearchBar collection={baseCollection} onSelect={setSelectedBasePoint} />
      <RadiusSlider value={radius} onChange={setRadius} />

      <button className="find-button" onClick={fetchNearby} disabled={!selectedBasePoint}>
        Find Nearby Matches
      </button>

      <CorrelationTable matches={nearbyMatches} collection={displayCollection} />
    </div>
  );
}