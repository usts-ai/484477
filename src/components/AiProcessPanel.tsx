import { motion } from 'framer-motion';
import { notifications } from '../data/mockData';

const notifColors = {
  warning: 'border-[#FF6600]/40 bg-[#FF6600]/10',
  success: 'border-[#2E7D32]/40 bg-[#2E7D32]/10',
  info: 'border-[#00AEEF]/40 bg-[#00AEEF]/10',
};

export function AiProcessPanel() {
  const aiMetrics = [
    { label: 'Documents analyses', value: '156', icon: 'doc' },
    { label: 'Anomalies detectees', value: '12', icon: 'alert' },
    { label: 'Temps economise', value: '68h', icon: 'time' },
    { label: 'Precision IA', value: '97.4%', icon: 'target' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl border border-[#2E7D32]/30 bg-gradient-to-br from-[#002D62]/80 to-[#1B5E20]/40 p-5 sm:p-6"
      >
        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#2E7D32]/20 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2E7D32]/30"
              >
                <svg className="h-4 w-4 text-[#66BB6A]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </motion.span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#66BB6A]">
                Moteur IA Claude
              </span>
            </div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              Analyse technique automatisee
            </h3>
            <p className="mt-1 max-w-lg text-sm text-white/60">
              Verification de conformite, detection des documents manquants et generation de rapports synthetiques en temps reel.
            </p>
          </div>
          <motion.div
            className="flex h-20 w-20 shrink-0 items-center justify-center self-center rounded-2xl border border-white/10 bg-white/5 sm:self-auto"
            animate={{ boxShadow: ['0 0 20px rgba(46,125,50,0.2)', '0 0 40px rgba(46,125,50,0.4)', '0 0 20px rgba(46,125,50,0.2)'] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            <span className="text-2xl font-bold text-[#66BB6A]">IA</span>
          </motion.div>
        </div>
        <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {aiMetrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -2 }}
              className="rounded-xl bg-white/5 p-3 text-center sm:p-4"
            >
              <p className="text-lg font-bold text-white sm:text-xl">{m.value}</p>
              <p className="mt-1 text-[10px] text-white/50 sm:text-xs">{m.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="space-y-2">
        <h4 className="mb-3 text-sm font-semibold text-white/80">Notifications en temps reel</h4>
        {notifications.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ x: 4 }}
            className={`flex items-start gap-3 rounded-xl border p-3 sm:p-4 ${notifColors[n.type]}`}
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
              className="mt-1 h-2 w-2 shrink-0 rounded-full bg-current opacity-60"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white/90">{n.text}</p>
              <span className="text-xs text-white/40">Il y a {n.time}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
