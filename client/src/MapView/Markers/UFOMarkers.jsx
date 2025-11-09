import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const ufoIcon = new L.Icon({
  iconUrl: '/icons/leaf-green1.png',
  iconSize: [25, 25],
});

export default function UFOMarkers({ data }) {
  return data.map((sighting, i) => (
    <Marker key={i} position={[sighting.latitude, sighting.longitude]} icon={ufoIcon}>
      <Popup>
        <b>{sighting.city}, {sighting.state}</b><br />
        Shape: {sighting.shape}
      </Popup>
    </Marker>
  ));
}
