
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function BarChart({ chartData }) {
    return(
      <div className="chart-container">
        <h2>UFO vs Haunted Sightings by State</h2>
        <Bar
          data={chartData}
          options={{
            responsive: true,
            maintainAspectRatio: false,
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
                grid: { display: false },
              },
              y: {
                beginAtZero: true,
              },
            },
          }}
        />
      </div>
    );
}