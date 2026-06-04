import { motion } from 'framer-motion';
import { recentDocuments } from '../data/mockData';

const docStatusColors: Record<string, string> = {
  Analyse: 'text-[#00AEEF] bg-[#00AEEF]/15',
  Manquant: 'text-[#FF6600] bg-[#FF6600]/15',
  Valide: 'text-[#66BB6A] bg-[#2E7D32]/20',
  Recu: 'text-white/80 bg-white/10',
  'En attente': 'text-white/60 bg-white/5',
};

export function DocumentsPanel() {
  return (
    <div className="space-y-3">
      {recentDocuments.map((doc, i) => (
        <motion.div
          key={doc.name}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ scale: 1.01, x: 4 }}
          className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-all hover:border-[#2E7D32]/30 hover:bg-white/[0.08] sm:gap-4 sm:p-4"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#002D62]/60 transition-colors group-hover:bg-[#2E7D32]/30 sm:h-11 sm:w-11">
            <svg className="h-5 w-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{doc.name}</p>
            <p className="text-xs text-white/40">
              {doc.dossier} · {doc.type}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold sm:text-xs ${docStatusColors[doc.statut]}`}>
              {doc.statut}
            </span>
            <span className="text-[10px] text-white/30 sm:text-xs">{doc.date}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
