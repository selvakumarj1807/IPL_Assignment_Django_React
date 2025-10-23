import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const TopEconomyChart = ({ data }) => {
  const chartData = Array.isArray(data) ? data.map(d => ({ bowler: d.bowler, economy: d.economy })) : [];
  return (
    <div style={{ width: '100%', height: 350 }}>
      <ResponsiveContainer>
        <BarChart data={chartData} layout="vertical">
          <XAxis type="number" />
          <YAxis dataKey="bowler" type="category" width={150}/>
          <Tooltip />
          <Bar dataKey="economy" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TopEconomyChart;