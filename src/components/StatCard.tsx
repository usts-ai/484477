import { motion } from 'framer-motion';
import { AnimatedCounter } from './AnimatedCounter';

type StatCardProps = {
  label: string;
  value: number;
  suffix?: string;
  change: string;
  trend: 'up' | 'down';
  index: number;
};

export function StatCard({ label, value, suffix, change, trend, index }: StatCardProps) {
  const isPositive = trend === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#2E7D32]/20 blur-2xl transition-all duration-500 group-hover:bg-[#2E7D32]/40" />
      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/60 sm:text-sm">
        {label}
      </p>
      <p className="text-3xl font-bold text-white sm:text-4xl">
        <AnimatedCounter value={value} suffix={suffix} />
      </p>
      <div className="mt-3 flex items-center gap-2">
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
            isPositive ? 'bg-[#2E7D32]/20 text-[#66BB6A]' : 'bg-[#FF6600]/20 text-[#FF8A65]'
          }`}
        >
          {isPositive ? (
            <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="mr-1 h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          )}
          {change}
        </span>
        <span className="text-xs text-white/40">vs mois dernier</span>
      </div>
    </motion.div>
  );
}
