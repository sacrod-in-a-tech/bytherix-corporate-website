import Container from "../../common/Container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import HeroStats from "./HeroStats";

/**
 * Hero
 * Restores the original Bytherix content — headline, service
 * summary, CTAs, and the Call Us / YouTube contact strip — inside a
 * modernized layout: light mesh-gradient backdrop, the original
 * navy geometric panel now anchoring a glass technology platform.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-paper-50 pt-[92px] pb-10 sm:pb-12 lg:pb-14"
    >
      {/* Background: mesh gradient + soft grid + floating particles */}
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(10,18,48,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(10,18,48,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 30%, black 40%, transparent 85%)",
        }}
      />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-teal-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/3 bottom-0 h-64 w-64 rounded-full bg-brand-navy-700/10 blur-[100px]" />

      {/* Ambient particles */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <span className="absolute left-[18%] top-[22%] h-1.5 w-1.5 rounded-full bg-brand-teal-500/50 animate-float-slow" />
        <span className="absolute left-[42%] top-[68%] h-1 w-1 rounded-full bg-brand-navy-700/40 animate-float-slow" />
      </div>

      {/* Bottom-left corner accent — a subtle, low-contrast gray
          sliver that just barely balances the navy panel, matching
          the reference (it's a faint corner detail, not a large
          panel). Sits at z-0 — above the section background, below
          the foreground content. Purely decorative. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 sm:h-24 lg:h-28"
      >
        <div
          className="absolute bottom-0 left-0 h-full w-[62%] sm:w-[46%] lg:w-[34%]"
          style={{
            background: "linear-gradient(200deg, #f6f6f4 0%, #ececea 100%)",
            clipPath: "polygon(0% 0%, 100% 100%, 0% 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(115deg, rgba(255,255,255,0.9) 0px, rgba(255,255,255,0.9) 1px, transparent 1px, transparent 26px)",
              clipPath: "polygon(0% 0%, 100% 100%, 0% 100%)",
            }}
          />
        </div>
        {/* small teal ring accent, as seen bottom-left in the reference */}
        <span className="absolute left-[10%] bottom-[28%] h-3.5 w-3.5 rounded-full border-2 border-brand-teal-400/70 sm:left-[9%]" />
      </div>

      <Container className="relative z-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-4">
        <HeroContent />
        <HeroImage />
      </Container>

      {/* Contact card — follows the CTAs with a compact gap, and
          just grazes the top of the gray corner accent, matching
          the reference. No large negative margins are used to
          reposition the hero itself. */}
      <Container className="relative z-10 mt-8 sm:mt-6 lg:mt-5">
        <HeroStats />
      </Container>
    </section>
  );
}