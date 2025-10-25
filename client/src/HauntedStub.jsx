import { useEffect, useState } from "react";

export default function HauntedStub() {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/haunted/client_stub");
        if (!res.ok) throw new Error("Failed to fetch");
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      }
    }
    fetchData();
  }, []);

  if (error) return <div>Error: {error}</div>;
  if (data.length === 0) return <div>Loading...</div>;

  return (
    <div>
      <h2>Sample Haunted Places</h2>
      {data.map((item, i) => (
        <div key={i} style={{ border: "1px solid #ccc", margin: "8px", padding: "8px" }}>
          <p><strong>City:</strong> {item.city}</p>
          <p><strong>Description:</strong> {item.description}</p>
          <p><strong>State:</strong> {item.state}</p>
        </div>
      ))}
    </div>
  );
}
