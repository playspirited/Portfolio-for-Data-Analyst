import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'High Value', value: 25, risk: 'Low' },
  { name: 'Medium Value', value: 45, risk: 'Medium' },
  { name: 'At Risk', value: 20, risk: 'High' },
  { name: 'Churned', value: 10, risk: 'Critical' },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

export function CustomerSegmentation() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
