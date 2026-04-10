import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const COLORS = ['#154212', '#2d5a27', '#4b654a', '#a1d494'];

const Charts = ({ data }) => {
  // Format data for Recharts
  const chartData = Object.keys(data).map(key => ({
    name: key,
    value: data[key]
  })).filter(item => item.value > 0);

  if (chartData.length === 0) return <p>No data to display yet.</p>;

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              borderRadius: '8px', 
              border: 'none', 
              boxShadow: '0 8px 40px rgba(0,0,0,0.1)' 
            }}
          />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
        {chartData.map((entry, index) => (
          <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: COLORS[index % COLORS.length] }}></div>
            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Charts;
