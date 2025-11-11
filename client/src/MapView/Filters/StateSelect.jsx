export default function StateSelect({ states, setStates }) {
  const allStates = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI',
    'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI',
    'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC',
    'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT',
    'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'DISPLAY ALL'
  ];

  const handleChange = e => {
    const selected = Array.from(e.target.selectedOptions, o => o.value);
    setStates(selected);
  };

  return (
    <div className="flex flex-col text-sm">
      <label htmlFor="state-select">Select States:</label>
      <select
        id="state-select"
        multiple
        value={states}
        onChange={handleChange}
        className="border p-2 rounded h-48"
      >
        {allStates.map(code => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </div>
  );
}
