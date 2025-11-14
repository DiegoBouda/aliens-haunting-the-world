import { useEffect } from 'react';
import { GeoJSON, useMap } from 'react-leaflet';
//import L from 'leaflet';
import usStatesGeoJson from '../data/us-states.geo.json';

export default function HeatMapLayer({ countsByState, onStateClick }) {
  const map = useMap();

  //console.log(usStatesGeoJson.features[0].properties);


  useEffect(() => {
    map.setView([37.8, -96], 4);
  }, [map]);
  const getColor = (count, mode) => {
    if (mode === 'ufo') {
      return count > 8000 ? '#800026' :
        count > 4000 ? '#BD0026' :
          count > 2000 ? '#E31A1C' :
            count > 1000 ? '#FC4E2A' :
              count > 500  ? '#FD8D3C' :
                count > 200  ? '#FEB24C' :
                  count > 50   ? '#FED976' :
                    '#FFEDA0';
    }

    // haunted mode
    return count > 800 ? '#800026' :
      count > 500 ? '#BD0026' :
        count > 300 ? '#E31A1C' :
          count > 200 ? '#FC4E2A' :
            count > 100 ? '#FD8D3C' :
              count > 50  ? '#FEB24C' :
                count > 10  ? '#FED976' :
                  '#FFEDA0';
  };


  const style = (feature) => {
    const name = feature.properties.NAME;
    const count = countsByState[name] || 0;
    console.log('name:', name, ' count:', count);
    return {
      fillColor: getColor(count),
      weight: 1,
      opacity: 1,
      color: 'white',
      fillOpacity: 0.7
    };
  };

  const onEachFeature = (feature, layer) => {
    layer.on({
      click: () => {
        onStateClick(feature.properties.postal);
      }
    });
  };

  return <GeoJSON data={usStatesGeoJson} style={style} onEachFeature={onEachFeature} />;
}
