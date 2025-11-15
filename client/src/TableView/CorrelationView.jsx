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

  const basePoint = showManualSearch ? selectedBasePoint : selectedMarker;
  const baseCol = showManualSearch ? baseCollection : selectedMarker?.collection || baseCollection;
  const targetCol = showManualSearch ? targetCollection 
    : selectedMarker?.collection === 'ufo' ? 'haunted' 
      : selectedMarker?.collection === 'haunted' ? 'ufo' 
        : targetCollection;

  const fetchNearby = async () => {
    if (!basePoint?.location) return;

    const [lng, lat] = basePoint.location.coordinates;
    const searchRadius = selectedMarker && !showManualSearch ? 20 : radius;
    
    try {
      const res = await fetch(
        `/api/correlation/nearby?baseCollection=${baseCol}` +
        `&targetCollection=${targetCol}` +
        `&lng=${lng}&lat=${lat}&radius=${searchRadius}`
      );
      const data = await res.json();
      setNearbyMatches(data);
      if (selectedMarker && !showManualSearch) setRadius(20);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (selectedMarker?.location) {
      fetchNearby();
    }
  }, [selectedMarker]);

  
  return (
    <div className="correlation-container">
      <h2 className="view-title">Correlation Explorer</h2>

      <div className="correlation-selectors">
        <CollectionSelector
          label="Base Collection:"
          value={baseCol}
          onChange={setBaseCollection}
          disabled={selectedMarker && !showManualSearch}
        />
        <CollectionSelector
          label="Target Collection:"
          value={targetCol}
          onChange={setTargetCollection}
          disabled={selectedMarker && !showManualSearch}
        />
      </div>

      <RadiusSlider value={radius} onChange={setRadius} />

      {selectedMarker && 
        <button
          className="toggle-search-btn"
          onClick={() => {
            setShowManualSearch(!showManualSearch);
            if (!showManualSearch) {
              setNearbyMatches([]); 
            }
          }}
        >
          {showManualSearch ? 'Hide Manual Search' : 'Manual Search'}
        </button>
      }

      {(showManualSearch || !selectedMarker) && 
        <SearchBar collection={baseCol} onSelect={setSelectedBasePoint} />
      }

      <button
        className="search-btn"
        onClick={fetchNearby}
        disabled={!basePoint?.location}
      >
        Search Nearby
      </button>

      <CorrelationTable matches={nearbyMatches} collection={targetCol} />
    </div>
  );
}