import { motion } from 'framer-motion';
import { requests } from '../data/mockData';

const statusColors: Record<string, string> = {
  'Analyse IA': 'bg-[#00AEEF]/20 text-[#00AEEF]',
  'Documents manquants': 'bg-[#FF6600]/20 text-[#FF8A65]',
  Conforme: 'bg-[#2E7D32]/20 text-[#66BB6A]',
  'Relance envoyee': 'bg-[#002D62]/40 text-white/80',
  'Nouvelle demande': 'bg-white/10 text-white/70',
};

const priorityColors = {
  haute: 'border-l-[#FF5252]',
  normale: 'border-l-[#00AEEF]',
  basse: 'border-l-white/30',
};

export function RequestsTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/50">
              <th className="px-4 py-4 sm:px-6">Reference</th>
              <th className="px-4 py-4 sm:px-6">Client / Projet</th>
              <th className="px-4 py-4 sm:px-6">Montant</th>
              <th className="px-4 py-4 sm:px-6">Statut</th>
              <th className="px-4 py-4 sm:px-6">Progression</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req, i) => (
              <motion.tr
                key={req.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                className={`border-b border-white/5 border-l-4 ${priorityColors[req.priorite]} cursor-pointer transition-colors`}
              >
                <td className="px-4 py-4 sm:px-6">
                  <span className="font-mono text-sm font-semibold text-white">{req.id}</span>
                  <span className="mt-0.5 block text-xs text-white/40">{req.date}</span>
                </td>
                <td className="px-4 py-4 sm:px-6">
                  <span className="block text-sm font-medium text-white">{req.client}</span>
                  <span className="text-xs text-white/50">{req.projet}</span>
                </td>
                <td className="px-4 py-4 sm:px-6 text-sm text-white/80">{req.montant}</td>
                <td className="px-4 py-4 sm:px-6">
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${statusColors[req.statut] || 'bg-white/10 text-white/70'}`}>
                    {req.statut}
                  </span>
                </td>
                <td className="px-4 py-4 sm:px-6">
                  <div className="flex items-center gap-3">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[#002D62] to-[#2E7D32]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${req.progression}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-white/70">{req.progression}%</span>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
