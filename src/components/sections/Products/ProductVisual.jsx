import { motion } from 'framer-motion';
import founderPhoto from '../../../assets/founder.png';
import oneForAllPhoto from '../../../assets/oneforall.png';

/**
 * ProductVisual
 * Artwork for the two product cards. Both now render actual photos
 * from src/assets/ — founder.png for "game" (Founder), oneforall.png
 * for "dashboard" (One For All) — shown in full with object-contain
 * so nothing gets cropped.
 */
export default function ProductVisual({ variant }) {
  if (variant === 'game') {
    return (
      <div className="relative h-56 sm:h-64 rounded-t-card overflow-hidden bg-gradient-to-br from-brand-red-600 via-brand-navy-950 to-surface-950">
        <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_30%_20%,rgba(234,69,83,0.5),transparent_45%)]" />
        <motion.img
          src={founderPhoto}
          alt="Founder"
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative h-56 sm:h-64 rounded-t-card overflow-hidden bg-gradient-to-br from-brand-navy-900 via-surface-900 to-brand-teal-600/30">
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_70%_30%,rgba(23,182,167,0.45),transparent_45%)]" />
      <motion.img
        src={oneForAllPhoto}
        alt="One For All"
        initial={{ opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}