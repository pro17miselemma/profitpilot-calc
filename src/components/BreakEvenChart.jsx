import { useSyncExternalStore } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getIsDarkMode, subscribeToTheme } from '../utils/theme';

const BreakEvenChart = ({ chartData }) => {
  const isDark = useSyncExternalStore(subscribeToTheme, getIsDarkMode, () => false);

  const gridStroke = isDark ? '#334155' : '#e2e8f0';
  const axisStroke = isDark ? '#94a3b8' : '#64748b';
  const tooltipStyle = {
    borderRadius: '12px',
    border: isDark ? '1px solid #334155' : 'none',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.15)',
    backgroundColor: isDark ? '#1e293b' : '#ffffff',
    color: isDark ? '#f1f5f9' : '#0f172a',
  };

  return (
    <ResponsiveContainer width="100%" height="85%">
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridStroke} />
        <XAxis dataKey="units" stroke={axisStroke} fontSize={12} tickLine={false} axisLine={false} />
        <YAxis
          stroke={axisStroke}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `$${value}`}
        />
        <Tooltip
          contentStyle={tooltipStyle}
          itemStyle={{ fontSize: '12px', fontWeight: 'bold', color: tooltipStyle.color }}
          labelStyle={{ color: tooltipStyle.color }}
        />
        <Area type="monotone" dataKey="revenue" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
        <Area type="monotone" dataKey="costs" stroke="#f87171" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default BreakEvenChart;
