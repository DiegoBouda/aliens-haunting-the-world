export default function CorrelationTable({ matches, collection }) {
  if (!matches || matches.length === 0) {
    return <p>No nearby matches found.</p>;
  }

  return (
    <>
      <h2>
        There are {matches.length} nearby {collection} locations:
      </h2>
      <div className="correlation-table-wrapper">
        <table className="correlation-table">
          <thead>
            <tr>
              <th>City</th>
              <th>State</th>
              {collection === 'ufo' && <th>Shape</th>}
              {collection === 'ufo' && <th>Datetime</th>}
              {collection === 'haunted' && <th>Description</th>}
              <th>Distance</th>
            </tr>
          </thead>
          <tbody>
            {matches.map((m, i) => <tr key={i}>
              <td>{m.city}</td>
              <td>{m.state}</td>
              {collection === 'ufo' && <td>{m.shape}</td>}
              {collection === 'ufo' && <td>{m.datetime}</td>}
              {collection === 'haunted' && <td>{m.description}</td>}
              <td>{m.distance}</td>
            </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}