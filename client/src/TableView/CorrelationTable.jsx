export default function CorrelationTable({ matches }) {
  if (!matches || matches.length === 0) {
    return <p>No nearby matches found.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Location</th>
          <th>Distance</th>
        </tr>
      </thead>
      <tbody>
        {matches.map((m, i) => 
          <tr key={i}>
            <td>{m.city}, {m.state}</td>
            <td>{m.distance}</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}