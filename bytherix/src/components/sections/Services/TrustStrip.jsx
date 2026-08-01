import { motion } from 'framer-motion';
import { TRUST_POINTS } from '../../../data/trustPoints';

/**
 * TrustStrip
 * Thin row of four reassurance points under the services grid.
 */
export default function TrustStrip() {
  return (
    <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-white/8 pt-10">
      {TRUST_POINTS.map((point, i) => {
        const Icon = point.icon;
        return (
          <motion.div
            key={point.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="flex items-start gap-3"
          >
            <Icon className="h-5 w-5 shrink-0 text-brand-teal-400 mt-0.5" strokeWidth={1.75} />
            <div>
              <h4 className="text-sm font-semibold text-white">{point.title}</h4>
              <p className="mt-0.5 text-xs text-white/45 leading-relaxed">{point.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
