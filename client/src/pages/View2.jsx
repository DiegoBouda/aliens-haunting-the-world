import { useEffect, useState } from "react";
import BarChart from "./BarChart";
import StateSelector from "./StateSelector";

export default function View2() {
  const [data, setData] = useState([]);
  const [visibleStates, setVisibleStates] = useState(10);
  
  useEffect(() => {
    const fetchData = async () => {
      try{
        const response = await fetch('/api/statistics/regional');
        const data = await response.json();
        const sorted = data.sort(
          (a, b) => b.ufoCount + b.hauntedCount - (a.ufoCount + a.hauntedCount)
        );
        setData(sorted);
      } catch (err) {
        console.error('Error fetching Regional data:', err);
      }
    }
    fetchData();
  }, [])

  const filteredData = data.slice(0, visibleStates);

  const chartData = {
    labels: filteredData.map((item) => item.state),
    datasets: [
      {
        label: "UFO Sightings",
        data: filteredData.map((item) => item.ufoCount),
        backgroundColor: 'rgba(255, 0, 55, 1)',
      },
      {
        label: "Haunted Locations",
        data: filteredData.map((item) => item.hauntedCount),
        backgroundColor: "rgba(72, 0, 253, 0.7)",
      },
    ],
  };

  return (
    <div className="view-container gray-gradient">
      <div className="view-content">
        <h1 className="view-title">View 2: State Chart</h1>
        <div className="content-section">
          <div className="content-card">
            <StateSelector
              total={data.length}
              visibleStates={visibleStates}
              setVisibleStates={setVisibleStates}
            />
            <BarChart chartData={chartData} />
          </div>
        </div>
      </div>
    </div>
  );
}


//Resources:
//https://blog.logrocket.com/using-chart-js-react/#installing-chart-js-react-project

