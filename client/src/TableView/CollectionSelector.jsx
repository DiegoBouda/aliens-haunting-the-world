export default function CollectionSelector({ label, value, onChange }) {
  return (
    <div className="selector-group">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="haunted">Haunted Places</option>
        <option value="ufo">UFO Sightings</option>
      </select>
    </div>
  );
}