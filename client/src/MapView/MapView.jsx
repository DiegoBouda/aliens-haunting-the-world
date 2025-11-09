import { useState, useEffect } from 'react';
import MapFilters from './Filters/MapFilters';
import MapContainer from './MapContainer';

export default function MapView() {
  const [timeline, setTimeline] = useState(null);
  const [range, setRange] = useState({ start: null, end: null });
  const [states, setStates] = useState([]);
  const [ufoData, setUfoData] = useState([]);
  const [hauntedData, setHauntedData] = useState([]);

  useEffect(() => {
    async function init() {
      const cachedTimeline = localStorage.getItem('timeline');
      const cachedHaunted = localStorage.getItem('haunted');

      if (cachedTimeline) setTimeline(JSON.parse(cachedTimeline));
      else {
        const res = await fetch('/api/timeline/timeRange');
        const data = await res.json();
        setTimeline(data);
        localStorage.setItem('timeline', JSON.stringify(data));
      }

      if (cachedHaunted) setHauntedData(JSON.parse(cachedHaunted));
      else {
        const res = await fetch('/api/haunted');
        const data = await res.json();
        setHauntedData(data);
        localStorage.setItem('haunted', JSON.stringify(data));
      }
    }
    init();
  }, []);

  const fetchUfoData = async () => {
    if (!range.start || !range.end || states.length === 0) return;
    const res = await fetch('/api/ufo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ start: range.start, end: range.end, states }),
    });
    const data = await res.json();
    setUfoData(data);
  };

  return (
    <div className="map-view">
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
  );
}
