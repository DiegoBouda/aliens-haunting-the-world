export default function StateSelector({ total, visibleStates, setVisibleStates }) {
    const options = [5, 10, 20, 30, 40, 50, total];
    return (
      <div className="selector-container">
        <label htmlFor="stateCount">Show:</label>
        <select
          id="stateCount"
          value={visibleStates}
          onChange={(e) => setVisibleStates(Number(e.target.value))}
        >
          {options.map((n) => (
            <option key={n} value={n}>
              {n === total ? "All" : n}
            </option>
          ))}
        </select>
        <span>states</span>
      </div>
    );
}