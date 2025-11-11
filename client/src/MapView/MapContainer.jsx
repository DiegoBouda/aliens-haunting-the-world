import { MapContainer as LeafletMap, TileLayer } from 'react-leaflet';
import UFOMarkers from './Markers/UFOMarkers';
import HauntedMarkers from './Markers/HauntedMarkers';
import 'leaflet/dist/leaflet.css';

export default function MapContainer({ haunted, ufo }) {
  console.log('in map container');
  return (
    <LeafletMap center={[37.8, -96]} zoom={4} style={{ height: '80vh', width: '100%' }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <HauntedMarkers data={haunted} />
      <UFOMarkers data={ufo} />
    </LeafletMap>
  );
}
