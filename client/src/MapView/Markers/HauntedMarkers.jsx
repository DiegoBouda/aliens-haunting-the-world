import { useState } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const hauntedIcon = new L.Icon({
  iconUrl: '/icons/leaf-red.png',
  iconSize: [25, 25],
});

export default function HauntedMarkers({ data }) {
  const [details, setDetails] = useState({});

  const fetchDetails = async (id) => {
    if (details[id]) return;
    try {
      const res = await fetch(`/api/haunted/byId/${id}`);
      const info = await res.json();
      setDetails(prev => ({ ...prev, [id]: info }));
    } catch (err) {
      console.error('Error fetching haunted place details:', err);
    }
  };

  return data.map((place, i) => {
    const info = details[place.id];
    return (
      <Marker
        key={place.id || i}
        position={[place.coordinates[1], place.coordinates[0]]}
        icon={hauntedIcon}
        eventHandlers={{
          click: () => fetchDetails(place.id),
        }}
      >
        <Popup>
          {info ? (
            <>
              <b>{info.city}, {info.state}</b><br />
              {info.description}
            </>
          ) : (
            <>Loading haunted place details...</>
          )}
        </Popup>
      </Marker>
    );
  });
}
