import { useEffect, useState } from 'react';
import CollectionSelector from './CollectionSelector';
import SearchBar from './SearchBar';
import RadiusSlider from './RadiusSlider';
import CorrelationTable from './CorrelationTable';
import './style/CorrelationView.css';

export default function CorrelationView({ selectedMarker }) {
  const [baseCollection, setBaseCollection] = useState('haunted');
  const [targetCollection, setTargetCollection] = useState('ufo');
  const [selectedBasePoint, setSelectedBasePoint] = useState(null);
  const [radius, setRadius] = useState(50);
  const [nearbyMatches, setNearbyMatches] = useState([]);
  const [showManualSearch, setShowManualSearch] = useState(false);

  const effectiveBaseCollection = selectedMarker?.collection || baseCollection;
  const effectiveTargetCollection = selectedMarker
    ? selectedMarker.collection === 'ufo'
      ? 'haunted'
      : selectedMarker.collection === 'haunted'
        ? 'ufo'
        : targetCollection
    : targetCollection;

  const effectiveBasePoint = selectedMarker || selectedBasePoint;

  useEffect(() => {
    if (!selectedMarker?.location) return;

    const fetchNearby = async () => {
      const [lng, lat] = selectedMarker.location.coordinates;
      
      const base = selectedMarker.collection;
      const target = selectedMarker.collection === 'ufo' ? 'haunted' : 'ufo';
      
      try {
        const res = await fetch(
          `/api/correlation/nearby?baseCollection=${base}` +
          `&targetCollection=${target}` +
          `&lng=${lng}&lat=${lat}&radius=20`
        );
        const data = await res.json();
        setNearbyMatches(data);
        setRadius(20); 
      } catch (err) {
        console.error(err);
      }
    };

    fetchNearby();
  }, [selectedMarker]);

  const handleSearch = async () => {
    if (!effectiveBasePoint?.location) return;

    const [lng, lat] = effectiveBasePoint.location.coordinates;
    try {
      const res = await fetch(
        `/api/correlation/nearby?baseCollection=${effectiveBaseCollection}` +
        `&targetCollection=${effectiveTargetCollection}` +
        `&lng=${lng}&lat=${lat}&radius=${radius}`
      );
      const data = await res.json();
      setNearbyMatches(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="correlation-container">
      <h2 className="view-title">Correlation Explorer</h2>

      <div className="correlation-selectors">
        <CollectionSelector
          label="Base Collection:"
          value={effectiveBaseCollection}
          onChange={setBaseCollection}
          disabled={selectedMarker && !showManualSearch}
        />
        <CollectionSelector
          label="Target Collection:"
          value={effectiveTargetCollection}
          onChange={setTargetCollection}
          disabled={selectedMarker && !showManualSearch}
        />
      </div>

      <RadiusSlider value={radius} onChange={setRadius} />

      {selectedMarker && 
        <button
          className="toggle-search-btn"
          onClick={() => setShowManualSearch(!showManualSearch)}
        >
          {showManualSearch ? 'Hide Manual Search' : 'Manual Search'}
        </button>
      }

      {(showManualSearch || !selectedMarker) && 
        <SearchBar collection={effectiveBaseCollection} onSelect={setSelectedBasePoint} />
      }

      <button
        className="search-btn"
        onClick={handleSearch}
        disabled={!effectiveBasePoint?.location}
      >
        Search Nearby
      </button>

      <CorrelationTable matches={nearbyMatches} collection={effectiveTargetCollection} />
    </div>
  );
}