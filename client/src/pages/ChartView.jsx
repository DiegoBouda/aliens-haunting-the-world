import { useEffect, useState } from 'react';
import BarChart from '../components/BarChart';
import StateSelector from '../components/StateSelector';

const stateNameToCode = {
  'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR',
  'California': 'CA', 'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE',
  'Florida': 'FL', 'Georgia': 'GA', 'Hawaii': 'HI', 'Idaho': 'ID',
  'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA', 'Kansas': 'KS',
  'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
  'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS',
  'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV',
  'New Hampshire': 'NH', 'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY',
  'North Carolina': 'NC', 'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK',
  'Oregon': 'OR', 'Pennsylvania': 'PA', 'Rhode Island': 'RI', 'South Carolina': 'SC',
  'South Dakota': 'SD', 'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT',
  'Vermont': 'VT', 'Virginia': 'VA', 'Washington': 'WA', 'West Virginia': 'WV',
  'Wisconsin': 'WI', 'Wyoming': 'WY'
};

export default function ChartView({ selectedState, setSelectedState }) {
  const [data, setData] = useState([]);
  const [visibleStates, setVisibleStates] = useState(10);
  const [filteredData, setFilteredData] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try{
        const response = await fetch('/api/statistics/regional');
        const data = await response.json();
        const sorted = data.sort(
          (a, b) => b.ufo + b.haunted - (a.ufo + a.haunted)
        );
        setData(sorted);
      } catch (err) {
        console.error('Error fetching Regional data:', err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (selectedState && data.length > 0) {
      const match = data.find(
        (item) => stateNameToCode[item.area] === selectedState.code
      );
      setFilteredData(match ? [match] : []);
    } else {
      setFilteredData(data.slice(0, visibleStates));
    }
  }, [selectedState, data, visibleStates]);

  const handleVisibleStatesChange = (newValue) => {
    setVisibleStates(newValue);
    if (selectedState && setSelectedState) {
      setSelectedState(null);
    }
  };

  const chartData = {
    labels: filteredData.map((item) => item.area),
    datasets: [
      {
        label: 'UFO Sightings',
        data: filteredData.map((item) => item.ufo),
        backgroundColor: 'rgba(255, 0, 55, 1)',
      },
      {
        label: 'Haunted Locations',
        data: filteredData.map((item) => item.haunted),
        backgroundColor: 'rgba(72, 0, 253, 0.7)',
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
              setVisibleStates={handleVisibleStatesChange}
            />
            {data.length > 0 ? 
              <BarChart chartData={chartData} />
              : <p>Loading chart...</p>
            }
          </div>
        </div>
      </div>
    </div>
  );
}


//Resources:
//https://blog.logrocket.com/using-chart-js-react/#installing-chart-js-react-project

