import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const ExtraRunsChart = ({ data }) => {
  const chartData = Array.isArray(data) ? data.map(d => ({ team: d.bowling_team, extra: d.extra_runs_sum })) : [];
  return (
    <div style={{ width: '100%', height: 350 }}>
      <ResponsiveContainer>
        <BarChart data={chartData}>
          <XAxis dataKey="team" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="extra" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExtraRunsChart;