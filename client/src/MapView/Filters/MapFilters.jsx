import DurationRange from './DurationRange';
import StateSelect from './StateSelect';

export default function MapFilters({ timeline, range, setRange, states, setStates, onFilterApply }){
  return (
    <div className="p-4 border-b space-y-3">
      <h2 className="text-lg font-semibold">Filters</h2>
      <DurationRange timeline={timeline} range={range} setRange={setRange} />
      <StateSelect states={states} setStates={setStates} />
      <button
        onClick={onFilterApply}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Load UFO Data
      </button>
    </div>
  );
}
