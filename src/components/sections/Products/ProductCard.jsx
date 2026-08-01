import { motion } from 'framer-motion';
import ProductVisual from './ProductVisual';
import Button from '../../common/Button';

/**
 * ProductCard
 * One entry in the Our Products grid (Founder / One For All).
 */
export default function ProductCard({ product, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group rounded-card overflow-hidden bg-surface-800 border border-white/5 hover:border-white/15 transition-colors"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-500 group-hover:scale-105">
          <ProductVisual variant={product.visual} />
        </div>
      </div>

      <div className="p-6 sm:p-8 text-center">
        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
          {product.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium text-brand-teal-400">{product.subtitle}</p>
        <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-sm mx-auto">
          {product.description}
        </p>
        <div className="mt-6">
          <Button variant="gradient" className="animate-gradient-pan">
            {product.cta}
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
