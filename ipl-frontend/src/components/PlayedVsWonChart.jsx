import React from 'react';
import { ResponsiveContainer, ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const PlayedVsWonChart = ({ data }) => {
  const chartData = Array.isArray(data) ? data.map(d => ({ team: d.team, played: d.played, won: d.won })) : [];
  return (
    <div style={{ width: '100%', height: 450 }}>
      <ResponsiveContainer>
        <ComposedChart data={chartData} layout="horizontal">
          <XAxis dataKey="team" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="played" />
          <Line dataKey="won" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PlayedVsWonChart;