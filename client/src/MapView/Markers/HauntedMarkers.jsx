import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const hauntedIcon = new L.Icon({
  iconUrl: './icons/leaf-red.png',
  iconSize: [25, 25],
});

export default function HauntedMarkers({ data }) {
  return data.map((place, i) => (
    <Marker key={i} position={[place.latitude, place.longitude]} icon={hauntedIcon}>
      <Popup>
        <b>{place.city}, {place.state}</b><br />
        {place.description}
      </Popup>
    </Marker>
  ));
}
