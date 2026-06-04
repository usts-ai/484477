import { motion } from 'framer-motion';

type BarData = { stage: string; count: number };

type BarChartProps = {
  data: BarData[];
};

export function BarChart({ data }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.count));

  return (
    <div className="flex h-48 items-end justify-between gap-2 sm:h-56 sm:gap-3">
      {data.map((item, i) => {
        const heightPercent = (item.count / max) * 100;
        return (
          <div key={item.stage} className="flex flex-1 flex-col items-center gap-2">
            <motion.div
              className="relative w-full overflow-hidden rounded-t-lg"
              style={{ height: `${heightPercent}%`, minHeight: '8%' }}
              initial={{ height: 0 }}
              whileInView={{ height: `${heightPercent}%` }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="absolute inset-0 rounded-t-lg bg-gradient-to-t from-[#002D62] to-[#2E7D32]"
                whileHover={{ filter: 'brightness(1.2)' }}
              />
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-white sm:text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                {item.count}
              </motion.span>
            </motion.div>
            <span className="text-center text-[9px] leading-tight text-white/50 sm:text-[10px]">
              {item.stage}
            </span>
          </div>
        );
      })}
    </div>
  );
}
