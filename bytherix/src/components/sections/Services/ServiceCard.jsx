import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * ServiceCard
 * One tile in the "What We Provide" grid.
 */
export default function ServiceCard({ service, index }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="group rounded-card bg-surface-800 border border-white/5 hover:border-white/15 p-7 transition-colors"
    >
      <span className={`grid place-items-center h-14 w-14 rounded-2xl ring-1 ${service.accent}`}>
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </span>

      <h3 className="mt-5 font-display font-bold text-lg text-white">{service.title}</h3>
      <p className="mt-2 text-sm text-white/55 leading-relaxed">{service.description}</p>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-xs text-white/40">
          Starting at <span className="font-semibold text-white/80">{service.price}</span>
        </span>
        <motion.span
          whileHover={{ x: 3 }}
          className="grid place-items-center h-9 w-9 rounded-full bg-white/5 text-white/70 group-hover:bg-brand-teal-500 group-hover:text-white transition-colors"
        >
          <ArrowRight className="h-4 w-4" />
        </motion.span>
      </div>
    </motion.article>
  );
}
