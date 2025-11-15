export default function CollectionSelector({ label, value, onChange, disabled = false}) {
  return (
    <div className="selector-group">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}>
        <option value="haunted">Haunted Places</option>
        <option value="ufo">UFO Sightings</option>
      </select>
    </div>
  );
}