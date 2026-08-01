import { motion } from 'framer-motion';
import { cn } from '../../../utils/cn';

/**
 * Card
 * Base surface used across Products / Services / Courses grids.
 * `dark` switches the surface for the near-black tech sections.
 */
export default function Card({ dark = false, hover = true, className, children, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={cn(
        'rounded-card overflow-hidden',
        dark
          ? 'bg-surface-800 border border-white/5 hover:border-brand-teal-500/40'
          : 'bg-white border border-brand-navy-900/5 shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
