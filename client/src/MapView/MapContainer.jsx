// src/components/MapView/MapContainer.jsx
import { MapContainer as LeafletMap, TileLayer } from 'react-leaflet';
import UFOMarkers from './Markers/UFOMarkers';
import HauntedMarkers from './Markers/HauntedMarkers';
import HeatMapLayer from './HeatMapLayer';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

function MapController({ zoomedState }) {
  const map = useMap();
  useEffect(() => {
    if (zoomedState && zoomedState.center) {
      // zoom into state (6-8 depending on density)
      map.setView(zoomedState.center, zoomedState.zoom || 7);
    } else {
      map.setView([37.8, -96], 4);
    }
  }, [map, zoomedState]);
  return null;
}

// MapContainer.jsx

export default function MapContainer({
  mode,
  countsByState,
  onStateClick,
  zoomedState,
  stateMarkers,
  setSelectedMarker,
  setCurrentView
}) {
  return (
    <LeafletMap center={[37.8, -96]} zoom={4} style={{ height: '80vh', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <MapController zoomedState={zoomedState} />

      {!zoomedState && (
        <HeatMapLayer countsByState={countsByState} onStateClick={onStateClick} />
      )}

      {zoomedState && (
        <>
          {mode === 'ufo' && (
            <UFOMarkers data={stateMarkers.ufo} setSelectedMarker={setSelectedMarker}
              setCurrentView={setCurrentView}/>
          )}
          {mode === 'haunted' && (
            <HauntedMarkers data={stateMarkers.haunted} setSelectedMarker={setSelectedMarker} 
              setCurrentView={setCurrentView} />
          )}
        </>
      )}
    </LeafletMap>
  );
}

