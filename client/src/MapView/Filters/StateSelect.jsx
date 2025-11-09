export default function StateSelect({ states, setStates }) {
  const allStates = [
    'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI',
    'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI',
    'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC',
    'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT',
    'VT', 'VA', 'WA', 'WV', 'WI', 'WY'
  ];

  const toggleState = code => {
    if (states.includes(code)) setStates(states.filter(s => s !== code));
    else setStates([...states, code]);
  };

  return (
    <div className="grid grid-cols-8 gap-1 text-sm">
      {allStates.map(code => (
        <button
          key={code}
          onClick={() => toggleState(code)}
          className={`border rounded p-1 
                    ${states.includes(code) ? 'bg-green-400 text-white' : 'bg-gray-100'}`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
