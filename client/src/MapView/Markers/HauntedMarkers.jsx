import { useState } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const hauntedIcon = new L.Icon({
  iconUrl: '/icons/leaf-red.png',
  iconSize: [25, 25],
});

export default function HauntedMarkers({ data, setSelectedMarker, setCurrentView }) {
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
    if (!place.location?.coordinates?.length) return null;

    const info = details[place._id];
    const [lng, lat] = place.location.coordinates;

    return (
      <Marker
        key={place._id || i}
        position={[lat, lng]}
        icon={hauntedIcon}
        eventHandlers={{
          click: () => fetchDetails(place._id),
        }}
      >
        <Popup>
          {info ? 
            <>
              <b>{info.city}, {info.state}</b><br />
              <b>{info.description}</b><br />
              <button
                onClick={() => {
                  setSelectedMarker({ ...place, collection: 'haunted' });
                  setCurrentView('TableView');
                }}
              >
                View Nearby UFOs
              </button>
            </>
            : <>Loading haunted place details...</>}
        </Popup>
      </Marker>
    );
  });
}
