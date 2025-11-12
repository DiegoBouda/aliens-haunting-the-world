import { useState, useEffect } from 'react';
import MapFilters from '../MapView/Filters/MapFilters';
import MapContainer from '../MapView/MapContainer';

export default function MapView() {
  const [timeline, setTimeline] = useState(null);
  const [range, setRange] = useState({ start: null, end: null });
  const [states, setStates] = useState([]);
  const [ufoData, setUfoData] = useState([]);
  const [hauntedData, setHauntedData] = useState([]);

  useEffect(() => {
    async function init() {
      const cachedTimeline = localStorage.getItem('timeline');
      if (cachedTimeline) {
        setTimeline(JSON.parse(cachedTimeline));
      } else {
        const res = await fetch('/api/timeline/timeRange');
        const data = await res.json();
        setTimeline(data);
        try {
          localStorage.setItem('timeline', JSON.stringify(data));
        } catch (e) {
          throw new Error('Failed to cache timeline: ' + e.message); 
        }
      }

      const cachedHaunted = localStorage.getItem('haunted');
      if (cachedHaunted) {
        setHauntedData(JSON.parse(cachedHaunted));
      }else{
        const res = await fetch('/api/haunted/bare-info-SMALL');
        const data = await res.json();
        const coordinatesOnly = data.map(item => ({
          id: item.id,
          coordinates: item.coordinates
        }));
        setHauntedData(coordinatesOnly);


        try {
          localStorage.setItem('haunted', JSON.stringify(coordinatesOnly));
        } catch (e) {
          throw new Error('Failed to cache haunted coordinates: ' + e.message);
        }
      }
    }
    init();
  }, []);


  const fetchUfoData = async () => {
    if (!range.start || !range.end || states.length === 0) return;
    const res = await fetch('/api/ufo/filteredByTimeAndState', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ start: range.start, end: range.end, states }),
    });
    const data = await res.json();
    setUfoData(data);
  };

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
