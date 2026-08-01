import { motion } from 'framer-motion';
import { Bot, Zap, ShieldCheck } from 'lucide-react';

/**
 * PlanVisual
 * Stand-in illustration (robotics / power / security) built from icons
 * and layered gradients — no external asset required. Replace with a
 * commissioned illustration at src/assets/illustrations/plans.svg later.
 */
export default function PlanVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[380px]">
      <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-navy-950 via-brand-navy-800 to-brand-red-600 rotate-6" />
      <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-tl from-brand-teal-600/40 via-transparent to-transparent -rotate-3" />

      <div className="absolute inset-0 grid place-items-center">
        <motion.span
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-8 left-8 grid place-items-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white"
        >
          <Bot className="h-7 w-7" strokeWidth={1.6} />
        </motion.span>

        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid place-items-center h-28 w-28 rounded-full bg-white shadow-glow-teal text-brand-navy-950"
        >
          <Zap className="h-12 w-12" strokeWidth={1.5} fill="currentColor" />
        </motion.span>

        <motion.span
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute bottom-8 right-8 grid place-items-center h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 text-white"
        >
          <ShieldCheck className="h-7 w-7" strokeWidth={1.6} />
        </motion.span>
      </div>
    </div>
  );
}
