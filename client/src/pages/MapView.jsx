import { useState, useEffect } from 'react';
import MapContainer from '../MapView/MapContainer';

export default function MapView({ setSelectedState, setSelectedMarker }) {
  const [countsByState, setCountsByState] = useState([]);
  const [zoomedState, setZoomedState] = useState(null);
  const [baseData, setBaseData] = useState('ufo');
  const [stateMarkers, setStateMarkers] = useState([]);

  const getStateCenter = (stateCode) => [37.8, -96]; // USA center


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
    const res = await fetch(`/api/${baseData}/bare-info/${stateCode}`);
    const minimalMarkers = await res.json();
    console.log(minimalMarkers);
    setStateMarkers(minimalMarkers);

    setZoomedState({
      code: stateCode,
      center: getStateCenter(stateCode),
      zoom: 7,
    });
  };

  const toggleBaseData = () => {
    setBaseData(prev => prev === 'ufo' ? 'haunted' : 'ufo');
  };

  return (
    <div className="view-container dark-gradient">
      <div className="view-content">
        <h1 className="view-title">View 1: US Heat Map</h1>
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
            />
          </div>
        </div>
      </div>
    </div>
  );
}
