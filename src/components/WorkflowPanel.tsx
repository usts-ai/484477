import { motion } from 'framer-motion';
import { workflowSteps } from '../data/mockData';

const statusStyles = {
  complete: 'bg-[#2E7D32] border-[#2E7D32]',
  active: 'bg-[#00AEEF] border-[#00AEEF] animate-pulse',
  pending: 'bg-white/10 border-white/20',
};

export function WorkflowPanel() {
  return (
    <div className="space-y-0">
      {workflowSteps.map((step, i) => (
        <motion.div
          key={step.step}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12 }}
          className="relative flex gap-4 pb-8 last:pb-0"
        >
          {i < workflowSteps.length - 1 && (
            <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-gradient-to-b from-[#2E7D32]/50 to-white/10" />
          )}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold text-white ${statusStyles[step.status]}`}
          >
            {step.status === 'complete' ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              step.step
            )}
          </motion.div>
          <motion.div
            whileHover={{ x: 4 }}
            className={`flex-1 rounded-xl border p-4 transition-all ${
              step.status === 'active'
                ? 'border-[#00AEEF]/40 bg-[#00AEEF]/10 shadow-lg shadow-[#00AEEF]/10'
                : 'border-white/10 bg-white/5'
            }`}
          >
            <h4 className="text-sm font-semibold text-white sm:text-base">{step.title}</h4>
            <p className="mt-1 text-xs text-white/50 sm:text-sm">{step.description}</p>
            {step.status === 'active' && (
              <motion.div
                className="mt-3 flex items-center gap-2"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <span className="h-2 w-2 rounded-full bg-[#00AEEF]" />
                <span className="text-xs font-medium text-[#00AEEF]">En cours de traitement...</span>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
