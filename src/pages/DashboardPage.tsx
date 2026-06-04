import { motion } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { HeroBanner } from '../components/HeroBanner';
import { StatCard } from '../components/StatCard';
import { LineChart } from '../components/LineChart';
import { DonutChart } from '../components/DonutChart';
import { BarChart } from '../components/BarChart';
import { RequestsTable } from '../components/RequestsTable';
import { WorkflowPanel } from '../components/WorkflowPanel';
import { DocumentsPanel } from '../components/DocumentsPanel';
import { AiProcessPanel } from '../components/AiProcessPanel';
import {
  stats,
  monthlyDemandes,
  documentStatus,
  workflowStages,
} from '../data/mockData';

function SectionTitle({ id, badge, title, subtitle }: { id: string; badge: string; title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-8 sm:mb-10"
    >
      <span className="mb-2 inline-block text-xs font-semibold uppercase tracking-widest text-[#66BB6A]">
        {badge}
      </span>
      <h2 id={id} className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-white/50 sm:text-base">{subtitle}</p>
    </motion.div>
  );
}

export function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#001a3d] text-white">
      <Header />
      <main>
        <HeroBanner />

        <section className="relative -mt-8 px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {stats.map((s, i) => (
                <StatCard
                  key={s.id}
                  label={s.label}
                  value={s.value}
                  suffix={s.suffix}
                  change={s.change}
                  trend={s.trend}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="demandes" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              id="demandes-title"
              badge="Gestion des demandes"
              title="Suivi en temps reel"
              subtitle="Ouverture, notifications automatiques et suivi de chaque demande dassurance construction."
            />
            <RequestsTable />
          </div>
        </section>

        <section id="documents" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              id="documents-title"
              badge="Documents"
              title="Reception et classement automatique"
              subtitle="Renommage selon protocole, relances automatiques et analyse des pieces manquantes."
            />
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
              >
                <h3 className="mb-4 text-sm font-semibold text-white/80 sm:text-base">
                  Documents recents
                </h3>
                <DocumentsPanel />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
              >
                <h3 className="mb-4 text-sm font-semibold text-white/80 sm:text-base">
                  Flux de travail automatise
                </h3>
                <WorkflowPanel />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="analytique" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              id="analytique-title"
              badge="Analytique"
              title="Indicateurs et rapports"
              subtitle="Visualisation dynamique des performances et export de rapports synthetiques."
            />
            <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6 lg:col-span-2"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white sm:text-base">Evolution des demandes</h3>
                  <span className="rounded-full bg-[#2E7D32]/20 px-3 py-1 text-xs font-medium text-[#66BB6A]">
                    +68% cette annee
                  </span>
                </div>
                <LineChart data={monthlyDemandes} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
              >
                <h3 className="mb-4 text-sm font-semibold text-white sm:text-base">Statut documents</h3>
                <DonutChart data={documentStatus} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6 lg:col-span-3"
              >
                <h3 className="mb-6 text-sm font-semibold text-white sm:text-base">
                  Pipeline du processus automatise
                </h3>
                <BarChart data={workflowStages} />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="processus" className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              id="processus-title"
              badge="Processus IA"
              title="Intelligence artificielle Claude"
              subtitle="Analyse technique automatisee, detection des anomalies et generation de rapports."
            />
            <AiProcessPanel />
          </div>
        </section>

        <section className="px-4 pb-8 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl"
          >
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80"
              alt="Immeubles et projets assures"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#002D62]/95 to-[#2E7D32]/80" />
            <div className="relative px-6 py-12 text-center sm:px-12 sm:py-16">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-bold text-white sm:text-3xl"
              >
                Pret a transformer vos processus ?
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mx-auto mt-3 max-w-lg text-sm text-white/70 sm:text-base"
              >
                Automatisez vos demandes dassurance construction des aujourdhui avec notre plateforme IA.
              </motion.p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="mt-6 rounded-full bg-white px-8 py-3 text-sm font-bold text-[#002D62] shadow-xl sm:text-base"
              >
                Demarrer maintenant
              </motion.button>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
