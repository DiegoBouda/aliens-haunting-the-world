
import { Bar } from "react-chartjs-2";

export default function BarChart({ chartData }) {
    <div className="chart-container">
        <h2 className="chartTitle">UFO vs Haunted Sightings by State</h2>
        <Bar
          data={chartData}
          options={{
            responsive: true,
            plugins: {
              legend: {
                position: "top",
              },
              title: {
                display: true,
                text: "Number of Sightings per State",
              },
            },
            scales: {
              x: {
                ticks: { autoSkip: false, maxRotation: 60, minRotation: 45 },
              },
              y: {
                beginAtZero: true,
              },
            },
          }}
        />
    </div>
}