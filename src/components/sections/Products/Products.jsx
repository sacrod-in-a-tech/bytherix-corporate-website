import Container from '../../common/Container';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../../../data/products';

/**
 * Products ("Our Products")
 * Dark tech surface, two flagship products side by side.
 * id="products" is the NavLinks "Our Product" scroll target.
 */
export default function Products() {
  return (
    <section id="products" className="relative bg-surface-950 py-20 sm:py-28 overflow-hidden">
      {/* subtle ambient glow, echoes the hero mesh but darker */}
      <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-[80%] rounded-full bg-brand-teal-500/10 blur-[100px]" />

      <Container className="relative">
        <h2
          className="text-center font-display font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white"
          style={{ textShadow: '0 0 30px rgba(255,255,255,0.35), 0 0 60px rgba(23,182,167,0.25)' }}
        >
          Our Products
        </h2>

        <div className="mt-14 grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
