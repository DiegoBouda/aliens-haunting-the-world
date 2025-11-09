import  { useState } from 'react';

export default function RadiusSlider({onChange, min = 10, max = 100 }) {
  const [radius, setRadius] = useState(50);

  const handleChange = (e) => {
    setRadius(Number(e.target.value));
    onChange(Number(e.target.value));
  };

  return (
    <div className="radius-slider-container">
      <div className="radius-slider-label">
        Search Radius: <span className="radius-value">{radius} km</span>
      </div>
      <div className="slider-wrapper">
        <input
          type="range"
          min={min}
          max={max}
          value={radius}
          onChange={handleChange}
          className="slider"
        />
        <div
          className="slider-bubble"
          style={{ left: `calc(${(radius - min) / (max - min) * 100}% - 15px)` }}
        >
          {radius} km
        </div>
      </div>
      <div className="slider-minmax">
        <span>{min} km</span>
        <span>{max} km</span>
      </div>
    </div>
  );
}