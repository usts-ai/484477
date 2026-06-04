import { motion } from 'framer-motion';

type Segment = { label: string; value: number; color: string };

type DonutChartProps = {
  data: Segment[];
};

export function DonutChart({ data }: DonutChartProps) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
      <div className="relative h-44 w-44 sm:h-48 sm:w-48">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          {data.map((segment, i) => {
            const strokeDasharray = (segment.value / total) * circumference;
            const strokeDashoffset = -offset;
            offset += strokeDasharray;
            return (
              <motion.circle
                key={segment.label}
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="12"
                strokeDasharray={`${strokeDasharray} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8 }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-white sm:text-3xl"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, type: 'spring' }}
          >
            {total}%
          </motion.span>
          <span className="text-xs text-white/50">Traites</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-3 sm:flex-col sm:gap-2">
        {data.map((segment, i) => (
          <motion.div
            key={segment.label}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.1 }}
            whileHover={{ x: 4 }}
            className="flex items-center gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-white/5"
          >
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: segment.color }} />
            <span className="text-sm text-white/80">{segment.label}</span>
            <span className="text-sm font-semibold text-white">{segment.value}%</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
