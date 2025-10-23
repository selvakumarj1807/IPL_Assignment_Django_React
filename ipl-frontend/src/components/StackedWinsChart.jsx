import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

const colors = ["#8884d8", "#82ca9d", "#ffc658", "#a4de6c", "#d0ed57", "#8dd1e1", "#83a6ed", "#8a89a6", "#c6b38e", "#b4a7d6"];

const StackedWinsChart = ({ data }) => {
  if (!data || !data.data) return null;
  const chartData = data.data.map(d => ({ ...d, season: String(d.season) }));

  return (
    <div style={{ width: '100%', height: 450 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
          <XAxis dataKey="season" />
          <YAxis />

          <Legend />
          {(data.teams || []).map((team, idx) => (
            <Bar
              key={team}
              dataKey={team}
              stackId="a"
              fill={colors[idx % colors.length]}
              isAnimationActive={false}
            />
          ))}
          <Tooltip
            contentStyle={{
              backgroundColor: 'black',   
              border: '1px solid #444',   
              borderRadius: '6px',
              color: 'white',             
              fontSize: '13px',
              padding: '10px',
            }}
            
          />
        </BarChart>

      </ResponsiveContainer>
    </div>
  );
}

export default StackedWinsChart;
