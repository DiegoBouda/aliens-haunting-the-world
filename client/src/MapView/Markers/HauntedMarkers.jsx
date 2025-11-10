import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const hauntedIcon = new L.Icon({
  iconUrl: './icons/leaf-red.png',
  iconSize: [25, 25],
});

export default function HauntedMarkers({ data }) {
  console.log(data[0]);
  return data.map((place, i) => (
    <Marker key={i} position={[place[0], place[1]]} icon={hauntedIcon}>
      <Popup>
        <b>{place.city}, {place.state}</b><br />
        {place.description}
      </Popup>
    </Marker>
  ));
}
