import { useState, useEffect } from 'react';
import MapFilters from '../MapView/Filters/MapFilters';
import MapContainer from '../MapView/MapContainer';

export default function MapView() {
  console.log('in map view');
  const [timeline, setTimeline] = useState(null);
  const [range, setRange] = useState({ start: null, end: null });
  const [states, setStates] = useState([]);
  const [ufoData, setUfoData] = useState([]);
  const [hauntedData, setHauntedData] = useState([]);

  useEffect(() => {
    console.log('in use effect');
    async function init() {
      const cachedTimeline = localStorage.getItem('timeline');
      console.log('1', cachedTimeline);
      if (cachedTimeline) {
        setTimeline(JSON.parse(cachedTimeline));
        console.log('2', cachedTimeline);
      } else {
        const res = await fetch('/api/timeline/timeRange');
        const data = await res.json();
        setTimeline(data);
        console.log('timeline info set');
        try {
          localStorage.setItem('timeline', JSON.stringify(data));
        } catch (e) {
          console.warn('Failed to cache timeline:', e);
        }
      }

      console.log('cached haunted', localStorage.getItem('haunted'));
      const cachedHaunted = localStorage.getItem('haunted');
      if (cachedHaunted) {
        console.log('getting local store info');
        setHauntedData(JSON.parse(cachedHaunted));
      }else{
        console.log('fetching haunted info');
        const res = await fetch('/api/haunted/bare-info-SMALL');
        const data = await res.json();
        console.log('got haunted info: ', data);

        const coordinatesOnly = data.map(item => ({
          id: item.id,
          coordinates: item.coordinates
        }));
        setHauntedData(coordinatesOnly);


        try {
          localStorage.setItem('haunted', JSON.stringify(coordinatesOnly));
        } catch (e) {
          console.warn('Failed to cache haunted coordinates:', e);
        }
      }
    }
    init();
  }, []);


  const fetchUfoData = async () => {
    console.log('fetching UFO info');
    console.log(range.start);
    console.log(range.end);
    if (!range.start || !range.end || states.length === 0) return;
    console.log('FETCHING');
    const res = await fetch('/api/ufo/filteredByTimeAndState', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ start: range.start, end: range.end, states }),
    });
    const data = await res.json();
    console.log(data);
    setUfoData(data);
  };

  console.log('rendering...');
  return (
    <div className="view-container dark-gradient">
      <div className="view-content">
        <h1 className="view-title">View 1: Heat Map</h1>
        <div className="content-section">
          <div className="content-card">
            <h2>Show Heat Map here</h2>   
            <MapFilters
              timeline={timeline}
              range={range}
              setRange={setRange}
              states={states}
              setStates={setStates}
              onFilterApply={fetchUfoData}
            />
            <MapContainer haunted={hauntedData} ufo={ufoData} />
          </div>
        </div>
      </div>
    </div>
  );
}
