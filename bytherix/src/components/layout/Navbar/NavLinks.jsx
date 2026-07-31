import { motion } from 'framer-motion';
import { NAV_LINKS } from '../../../constants/navigation';
import { scrollToSection } from '../../../utils/scrollToSection';

/**
 * NavLinks
 * Desktop-only horizontal nav. Underline sweeps in on hover for a
 * premium micro-interaction instead of an abrupt color swap.
 */
export default function NavLinks({ className = '' }) {
  return (
    <ul className={`hidden lg:flex items-center gap-8 ${className}`}>
      {NAV_LINKS.map((link) => (
        <li key={link.href} className="relative group">
          <button
            onClick={() => scrollToSection(link.href)}
            className="font-body text-[15px] font-medium text-brand-navy-900/85 hover:text-brand-navy-950 transition-colors py-2"
          >
            {link.label}
          </button>
          <motion.span
            className="absolute left-0 -bottom-0.5 h-[2px] bg-brand-teal-500 rounded-full"
            initial={{ width: 0 }}
            whileHover={{ width: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          />
        </li>
      ))}
    </ul>
  );
}
