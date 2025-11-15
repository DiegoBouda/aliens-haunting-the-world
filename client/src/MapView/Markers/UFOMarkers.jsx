import { useState } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const ufoIcon = new L.Icon({
  iconUrl: '/icons/leaf-green1.png',
  iconSize: [25, 25],
});

export default function UFOMarkers({ data, setSelectedMarker, setCurrentView }) {
  const [details, setDetails] = useState({});
  console.log(data);

  const fetchDetails = async (id) => {
    if (details[id]) return;
    try {
      const res = await fetch(`/api/ufo/byId/${id}`);
      const info = await res.json();
      setDetails((prev) => ({ ...prev, [id]: info }));
    } catch (err) {
      console.error('Error fetching UFO details:', err);
    }
  };

  return data.map((sighting, i) => {
    if (!sighting.location?.coordinates?.length) return null;

    const info = details[sighting._id];
    const [lng, lat] = sighting.location.coordinates;

    return (
      <Marker
        key={sighting._id || i}
        position={[lat, lng]}
        icon={ufoIcon}
        eventHandlers={{
          click: () => fetchDetails(sighting._id),
        }}
      >
        <Popup>
          {info ? 
            <>
              <b>{info.city}, {info.state}</b><br />
              <b>Date:</b> {info.datetime}<br />
              <b>Shape:</b> {info.shape}<br />
              <b>Duration:</b> {info.duration}<br />
              <b>Description:</b> {info.comments}<br />
              <button
                onClick={() => {
                  setSelectedMarker({ ...sighting, collection: 'ufo' });

                  setCurrentView('TableView');
                }}
              >
                View Nearby Haunted Places
              </button>
            </>
            : <>Loading sighting details...</>}
        </Popup>
      </Marker>
    );
  });
}
