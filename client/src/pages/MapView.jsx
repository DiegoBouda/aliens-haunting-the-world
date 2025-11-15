import { useState, useEffect } from 'react';
import MapContainer from '../MapView/MapContainer';

export default function MapView({ setSelectedState, setSelectedMarker, setCurrentView}) {
  const [countsByState, setCountsByState] = useState([]);
  const [zoomedState, setZoomedState] = useState(null);
  const [baseData, setBaseData] = useState('ufo');
  const [stateMarkers, setStateMarkers] = useState({ ufo: [], haunted: [] });

  const getStateCenter = (stateCode) => {
    // You can create a mapping from state codes to lat/lng for proper zoom
    const stateCenters = {
      CA: [36.7783, -119.4179],
      TX: [31.9686, -99.9018],
      MN: [46.7296, -94.6859],
      AZ: [34.0489, -111.0937],
      // add all states here...
    };
    // fallback: US center
    return stateCenters[stateCode] || [37.8, -96]; 
  };

  useEffect(() => {
    async function fetchAggregated() {
      const res = await fetch('/api/statistics/regional');
      const data = await res.json();
      setCountsByState(data);
    }
    fetchAggregated();
  }, []);

  const transformedCounts = Object.fromEntries(
    countsByState.map(item => [
      item.area,
      baseData === 'ufo' ? item.ufo : item.haunted
    ])
  );

  const handleStateClick = async (stateCode) => {
    setSelectedState({ code: stateCode });

    // Fetch both UFO and Haunted for the selected state
    const [ufoRes, hauntedRes] = await Promise.all([
      fetch(`/api/ufo/bare-info/${stateCode}`),
      fetch(`/api/haunted/bare-info/${stateCode}`)
    ]);
    const [ufoMarkers, hauntedMarkers] = await Promise.all([ufoRes.json(), hauntedRes.json()]);

    setStateMarkers({ ufo: ufoMarkers, haunted: hauntedMarkers });

    setZoomedState({
      code: stateCode,
      center: getStateCenter(stateCode),
      zoom: 7,
    });
  };

  const toggleBaseData = () => setBaseData(prev => prev === 'ufo' ? 'haunted' : 'ufo');

  return (
    <div className="view-container dark-gradient">
      <div className="view-content">
        <h1 className="view-title">US Heat Map</h1>
        <div className="content-section">
          <div className="flex justify-end mb-2">
            <button
              className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
              onClick={toggleBaseData}
            >
              {baseData === 'ufo' ? 'Show Haunted Map' : 'Show UFO Map'}
            </button>
          </div>

          <div className="content-card">
            <MapContainer
              mode={baseData}
              countsByState={transformedCounts}
              onStateClick={handleStateClick}
              zoomedState={zoomedState}
              stateMarkers={stateMarkers}
              setSelectedMarker={setSelectedMarker}
              setCurrentView={setCurrentView}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
