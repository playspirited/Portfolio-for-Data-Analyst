import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { channel: 'Email', roi: 420, conversions: 850 },
  { channel: 'Social', roi: 280, conversions: 620 },
  { channel: 'Paid Ads', roi: 350, conversions: 740 },
  { channel: 'Organic', roi: 510, conversions: 920 },
  { channel: 'Referral', roi: 390, conversions: 680 },
];

export function PerformanceMetrics() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="channel" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="roi" fill="#3b82f6" />
        <Bar dataKey="conversions" fill="#10b981" />
      </BarChart>
    </ResponsiveContainer>
  );
}
