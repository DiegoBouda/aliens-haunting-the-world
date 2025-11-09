import { useState } from 'react';

export default function DurationRange({ timeline, range, setRange }) {
  const [start, setStart] = useState(range.start || '');
  const [end, setEnd] = useState(range.end || '');

  const handleApply = () => {
    setRange({ start, end });
  };

  return (
    <div className="flex gap-2 items-center">
      <label>From:</label>
      <input
        type="number"
        value={start}
        onChange={e => setStart(e.target.value)}
        min={timeline?.start}
        max={timeline?.end}
        className="border p-1 rounded"
      />
      <label>To:</label>
      <input
        type="number"
        value={end}
        onChange={e => setEnd(e.target.value)}
        min={timeline?.start}
        max={timeline?.end}
        className="border p-1 rounded"
      />
      <button onClick={handleApply} className="bg-blue-500 text-white px-3 py-1 rounded">
        Apply
      </button>
    </div>
  );
}
