import { motion } from 'framer-motion';

type DataPoint = { month: string; value: number };

type LineChartProps = {
  data: DataPoint[];
};

export function LineChart({ data }: LineChartProps) {
  const max = Math.max(...data.map((d) => d.value));
  const width = 100;
  const height = 60;
  const padding = 4;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - (d.value / max) * (height - padding * 2);
    return `${x},${y}`;
  });

  const areaPoints = `${padding},${height - padding} ${points.join(' ')} ${width - padding},${height - padding}`;

  return (
    <div className="w-full">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-40 w-full sm:h-48" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2E7D32" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#2E7D32" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="strokeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#002D62" />
            <stop offset="100%" stopColor="#2E7D32" />
          </linearGradient>
        </defs>
        <motion.polygon
          points={areaPoints}
          fill="url(#lineGradient)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
        <motion.polyline
          points={points.join(' ')}
          fill="none"
          stroke="url(#strokeGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        {data.map((d, i) => {
          const x = padding + (i / (data.length - 1)) * (width - padding * 2);
          const y = height - padding - (d.value / max) * (height - padding * 2);
          return (
            <motion.circle
              key={d.month}
              cx={x}
              cy={y}
              r="1.8"
              fill="#FFFFFF"
              stroke="#2E7D32"
              strokeWidth="0.8"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 + i * 0.1 }}
              whileHover={{ scale: 2 }}
            />
          );
        })}
      </svg>
      <div className="mt-2 flex justify-between px-1">
        {data.map((d) => (
          <span key={d.month} className="text-[10px] text-white/50 sm:text-xs">
            {d.month}
          </span>
        ))}
      </div>
    </div>
  );
}
