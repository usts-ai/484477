import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function HeroBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Assurance', 'Construction', 'Automatisee'];

  return (
    <section
      id="overview"
      ref={ref}
      className="relative flex min-h-[85vh] items-center overflow-hidden pt-20 sm:min-h-[90vh] sm:pt-24"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
          alt="Chantier de construction"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#002D62]/90 via-[#002D62]/80 to-[#001a3d]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZG9kZCI+PGcgZmlsbD0iI2ZmZiIgZmlsbC1vcGFjaXR5PSIwLjAzIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZoLTJWMjBoMnYtNHptMCAyMGgydi00aC0ydjR6bTAtNmgtMnY0aDJ2LTR6bTAtNmgtMnY0aDJ2LTR6bTAtNmgtMnY0aDJ2LTR6bTAtNmgtMnY0aDJ2LTR6bTAtNmgtMnY0aDJ2LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2E7D32]/40 bg-[#2E7D32]/20 px-4 py-1.5 text-xs font-semibold text-[#66BB6A] sm:text-sm"
          >
            <motion.span
              animate={{ opacity: [1, 0.4, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="h-2 w-2 rounded-full bg-[#66BB6A]"
            />
            Powered by IA Claude
          </motion.span>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            {words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.6 }}
                className="block"
              >
                {i === 2 ? (
                  <span className="bg-gradient-to-r from-[#66BB6A] to-[#00AEEF] bg-clip-text text-transparent">
                    {word}
                  </span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-white/70 sm:mt-6 sm:text-lg"
          >
            Plateforme intelligente pour automatiser le traitement des demandes dassurance construction.
            Gestion documentaire, relances automatiques et analyse technique par IA.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(46,125,50,0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full bg-gradient-to-r from-[#2E7D32] to-[#1B5E20] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2E7D32]/30 sm:px-8 sm:py-3.5 sm:text-base"
            >
              Explorer le tableau de bord
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' }}
              whileTap={{ scale: 0.98 }}
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm sm:px-8 sm:py-3.5 sm:text-base"
            >
              Voir la demonstration
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-4 sm:gap-4"
        >
          {[
            { val: '500+', label: 'Dossiers traites' },
            { val: '94%', label: 'Conformite' },
            { val: '4.2j', label: 'Delai moyen' },
            { val: '24/7', label: 'Suivi automatise' },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              whileHover={{ y: -4, borderColor: 'rgba(46,125,50,0.5)' }}
              className="rounded-xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-md sm:p-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.3 + i * 0.1 }}
            >
              <p className="text-xl font-bold text-white sm:text-2xl">{item.val}</p>
              <p className="mt-1 text-[10px] text-white/50 sm:text-xs">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <a href="#demandes" className="flex flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/70">
          <span className="text-[10px] uppercase tracking-widest">Defiler</span>
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
