import { useEffect, useState } from 'react';
import CollectionSelector from './CollectionSelector';
import BasePointSearchBar from './SearchBar';
import RadiusSlider from './RadiusSlider';
import CorrelationTable from './CorrelationTable';

export default function CorrelationView() {
  const [baseCollection, setBaseCollection] = useState('haunted');
  const [targetCollection, setTargetCollection] = useState('ufo');
  const [selectedBasePoint, setSelectedBasePoint] = useState(null);
  const [radius, setRadius] = useState(50);
  const [nearbyMatches, setNearbyMatches] = useState([]);

  useEffect(() => {
    if (!selectedBasePoint || !radius) return;

    const fetchNearby = async () => {
      try {
        const res = await fetch(
          `/api/correlation/nearby?baseCollection=${baseCollection}` +
          `&targetCollection=${targetCollection}` +
          `&lng=${selectedBasePoint.location[0]}` +
          `&lat=${selectedBasePoint.location[1]}` +
          `&radius=${radius}`
        );
        const data = await res.json();
        setNearbyMatches(data.data);
      } catch (err) {
        console.error('Error fetching nearby locations:', err);
      }
    };

    fetchNearby();
  }, [selectedBasePoint, radius, baseCollection, targetCollection]);

  return (
    <div>
      <h2>Correlation Explorer</h2>

      <CollectionSelector label="Base Collection:" onChange={setBaseCollection} />
      <CollectionSelector label="Target Collection:" onChange={setTargetCollection} />

      <BasePointSearchBar collection={baseCollection} onSelect={setSelectedBasePoint} />
      <RadiusSlider onChange={setRadius} />

      <CorrelationTable matches={nearbyMatches} />
    </div>
  );
}