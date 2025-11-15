import { useState, useEffect } from 'react';
import MapContainer from '../MapView/MapContainer';

const stateNameToCode = {
  'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR',
  'California': 'CA', 'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE',
  'Florida': 'FL', 'Georgia': 'GA', 'Hawaii': 'HI', 'Idaho': 'ID',
  'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA', 'Kansas': 'KS',
  'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
  'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS',
  'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV',
  'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY',
  'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK',
  'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC',
  'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT',
  'Vermont': 'VT', 'Virginia': 'VA', 'Washington': 'WA', 'West Virginia': 'WV',
  'Wisconsin': 'WI', 'Wyoming': 'WY'
};

export default function MapView({ setSelectedState, setSelectedMarker, setCurrentView }) {
  const [countsByState, setCountsByState] = useState([]);
  const [zoomedState, setZoomedState] = useState(null);
  const [baseData, setBaseData] = useState('ufo');
  const [allMarkers, setAllMarkers] = useState({ ufo: [], haunted: [] });
  const [visibleMarkers, setVisibleMarkers] = useState({ ufo: [], haunted: [] });
  const batchSize = 20;

  const getStateCenter = (stateCode) => {
    const stateCenters = {
      AL: [32.806671, -86.791130], AK: [61.370716, -152.404419], AZ: [33.729759, -111.431221],
      AR: [34.969704, -92.373123], CA: [36.116203, -119.681564], CO: [39.059811, -105.311104],
      CT: [41.597782, -72.755371], DE: [39.318523, -75.507141], FL: [27.766279, -81.686783],
      GA: [33.040619, -83.643074], HI: [21.094318, -157.498337], ID: [44.240459, -114.478828],
      IL: [40.349457, -88.986137], IN: [39.849426, -86.258278], IA: [42.011539, -93.210526],
      KS: [38.526600, -96.726486], KY: [37.668140, -84.670067], LA: [31.169546, -91.867805],
      ME: [44.693947, -69.381927], MD: [39.063946, -76.802101], MA: [42.230171, -71.530106],
      MI: [43.326618, -84.536095], MN: [45.694454, -93.900192], MS: [32.741646, -89.678696],
      MO: [38.456085, -92.288368], MT: [46.921925, -110.454353], NE: [41.125370, -98.268082],
      NV: [38.313515, -117.055374], NH: [43.452492, -71.563896], NJ: [40.298904, -74.521011],
      NM: [34.840515, -106.248482], NY: [42.165726, -74.948051], NC: [35.630066, -79.806419],
      ND: [47.528912, -99.784012], OH: [40.388783, -82.764915], OK: [35.565342, -96.928917],
      OR: [44.572021, -122.070938], PA: [40.590752, -77.209755], RI: [41.680893, -71.511780],
      SC: [33.856892, -80.945007], SD: [44.299782, -99.438828], TN: [35.747845, -86.692345],
      TX: [31.054487, -97.563461], UT: [40.150032, -111.862434], VT: [44.045876, -72.710686],
      VA: [37.769337, -78.169968], WA: [47.400902, -121.490494], WV: [38.491226, -80.954456],
      WI: [44.268543, -89.616508], WY: [42.755966, -107.302490]
    };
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
    countsByState.map(item => [item.area, baseData === 'ufo' ? item.ufo : item.haunted])
  );

  const handleStateClick = async (stateName) => {
    const stateCode = stateNameToCode[stateName];
    if (!stateCode) return;

    console.log(stateCode);
    setSelectedState({ code: stateCode });

    const [ufoRes, hauntedRes] = await Promise.all([
      fetch(`/api/ufo/bare-info/${stateCode}`),
      fetch(`/api/haunted/bare-info/${stateCode}`)
    ]);
    const [ufoMarkers, hauntedMarkers] = await Promise.all([ufoRes.json(), hauntedRes.json()]);

    setAllMarkers({ ufo: ufoMarkers, haunted: hauntedMarkers });
    setVisibleMarkers({ ufo: [], haunted: [] });

    setZoomedState({ code: stateCode, center: getStateCenter(stateCode), zoom: 7 });
  };

  useEffect(() => {
    if (!zoomedState) return;
    const modeMarkers = allMarkers[baseData];
    if (!modeMarkers || modeMarkers.length === 0) return;

    let index = 0;
    const interval = setInterval(() => {
      const nextBatch = modeMarkers.slice(index, index + batchSize);
      setVisibleMarkers(prev => ({ ...prev, [baseData]: [...prev[baseData], ...nextBatch] }));
      index += batchSize;
      if (index >= modeMarkers.length) clearInterval(interval);
    }, 100);

    return () => clearInterval(interval);
  }, [allMarkers, baseData, zoomedState]);

  const toggleBaseData = () => {
    setBaseData(prev => prev === 'ufo' ? 'haunted' : 'ufo');
    setVisibleMarkers({ ...visibleMarkers, [baseData === 'ufo' ? 'haunted' : 'ufo']: [] });
  };

  // Refresh button handler
  const handleRefresh = () => {
    setBaseData('ufo');              // back to heatmap
    setZoomedState(null);             // reset zoom
    setVisibleMarkers({ ufo: [], haunted: [] }); // clear markers
  };

  return (
    <div className="view-container dark-gradient">
      <div className="view-content">
        <h1 className="view-title">US Heat Map</h1>
        <div className="content-section">
          <div className="flex justify-end mb-2 gap-2">
            <button
              className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700"
              onClick={toggleBaseData}
            >
              {baseData === 'ufo' ? 'Show Haunted Map' : 'Show UFO Map'}
            </button>
            <button
              className="px-4 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700"
              onClick={handleRefresh}
            >
              Refresh
            </button>
          </div>

          <div className="content-card">
            <MapContainer
              mode={baseData}
              countsByState={transformedCounts}
              onStateClick={handleStateClick}
              zoomedState={zoomedState}
              stateMarkers={visibleMarkers}
              setSelectedMarker={setSelectedMarker}
              setCurrentView={setCurrentView}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
