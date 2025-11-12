import { useState, useEffect } from 'react';

export default function DurationRange({ timeline, range, setRange }) {
  const [start, setStart] = useState(range.start || '');
  const [end, setEnd] = useState(range.end || '');

  useEffect(() => {
    if (timeline && !range.start && !range.end) {
      const formattedStart = formatForInput(timeline.start);
      const formattedEnd = formatForInput(timeline.end);
      setStart(formattedStart);
      setEnd(formattedEnd);
      setRange({ start: formattedStart, end: formattedEnd });
    }
  }, [timeline, range.start, range.end, setRange]);

  const handleApply = () => {
    setRange({ start, end });
  };

  return (
    <div className="flex gap-2 items-center">
      <label>From:</label>
      <input
        type="datetime-local"
        value={start}
        min={timeline ? formatForInput(timeline.start) : ''}
        max={timeline ? formatForInput(timeline.end) : ''}
        onChange={e => setStart(e.target.value)}
        className="border p-1 rounded"
      />
      <label>To:</label>
      <input
        type="datetime-local"
        value={end}
        min={timeline ? formatForInput(timeline.start) : ''}
        max={timeline ? formatForInput(timeline.end) : ''}
        onChange={e => setEnd(e.target.value)}
        className="border p-1 rounded"
      />
      <button
        onClick={handleApply}
        className="bg-blue-500 text-white px-3 py-1 rounded"
      >
        Apply
      </button>
    </div>
  );
}

function formatForInput(dateStr) {
  const [m, d, rest] = dateStr.split('/');
  const [y, time] = rest.split(' ');
  const [hours, minutes] = time.split(':');
  if (hours === '24') {
    const date = new Date(`${m}/${parseInt(d) + 1}/${y}`);
    return `${date.toISOString().slice(0, 10)}T00:${minutes}`;
  }
  const date = new Date(`${m}/${d}/${y} ${hours}:${minutes}`);
  return date.toISOString().slice(0, 16);
}
