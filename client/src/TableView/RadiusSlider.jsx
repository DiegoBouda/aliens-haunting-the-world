export default function RadiusSlider({ value, onChange, min = 1, max = 100 }) {
  return (
    <div className="radius-slider-container">
      <div className="radius-slider-label">
        Search Radius: <span className="radius-value">{value} km</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
      />
    </div>
  );
}