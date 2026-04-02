import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';


const resultData=[
  { "id": 1, "name": "Student 1", "physics": 78, "chemistry": 82, "math": 85 },
  { "id": 2, "name": "Student 2", "physics": 65, "chemistry": 70, "math": 72 },
  { "id": 3, "name": "Student 3", "physics": 88, "chemistry": 91, "math": 89 },
  { "id": 4, "name": "Student 4", "physics": 55, "chemistry": 60, "math": 58 },
  { "id": 5, "name": "Student 5", "physics": 92, "chemistry": 87, "math": 90 },
  { "id": 6, "name": "Student 6", "physics": 73, "chemistry": 75, "math": 78 },
  { "id": 7, "name": "Student 7", "physics": 81, "chemistry": 79, "math": 84 },
  { "id": 8, "name": "Student 8", "physics": 67, "chemistry": 72, "math": 69 },
  { "id": 9, "name": "Student 9", "physics": 59, "chemistry": 64, "math": 61 },
  { "id": 10, "name": "Student 10", "physics": 85, "chemistry": 88, "math": 90 }
]

const ResultsChart = () => {
    return (
        <div>
            <LineChart width={1200} height={600} data={resultData}>
                <XAxis dataKey={'name'}></XAxis>
                <YAxis></YAxis>
                 <Line dataKey={'physics'}></Line>
                 <Line dataKey={'math'} stroke='green'></Line>
                 <Line dataKey={'chemistry'} stroke='red'></Line>
            </LineChart>
           
        </div>
    );
};

export default ResultsChart;