import Container from '../../common/Container';
import SectionTitle from '../../common/SectionTitle';
import ServiceCard from './ServiceCard';
import TrustStrip from './TrustStrip';
import { SERVICES } from '../../../data/services';

/**
 * Services ("What We Provide")
 * Dark section, six-tile capability grid + trust strip.
 * id="services" is the NavLinks "We Offer" scroll target.
 */
export default function Services() {
  return (
    <section id="services" className="bg-surface-950 py-20 sm:py-28">
      <Container>
        <SectionTitle eyebrow="What We Offer" heading="What We Provide" light />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        <TrustStrip />
      </Container>
    </section>
  );
}
