import Image from "next/image";
import { HeroScene } from "@/components/hero/HeroScene";
import { profile } from "@/data/content";

export function Hero() {
  return (
    <section
      id="top"
      data-tone="dark"
      aria-labelledby="hero-heading"
      className="hero-section page-shell"
    >
      <div className="hero-copy">
        <div className="hero-name">
          <p className="kicker mb-3">
            {profile.role} · {profile.location}
          </p>
          <h1
            id="hero-heading"
            data-hero-split
            className="type-display text-paper"
          >
            Taqi
            <br />
            Naqvi
          </h1>
          <p data-reveal-body className="type-body mt-3 max-w-xl text-muted">
            {profile.sharpLine}
          </p>
        </div>
        <div className="hero-aside">
          <div className="hero-photo">
            <Image
              src="/images/taqi-naqvi.webp"
              alt="Portrait of Taqi Naqvi"
              fill
              sizes="(max-width: 1023px) 80px, 160px"
              className="hero-photo-img"
              priority
            />
          </div>
          <p data-hero-split className="type-subheading text-paper">
            {profile.secondaryRole}
          </p>
        </div>
      </div>

      <div
        id="hero-scene"
        className="hero-stage panel relative min-h-[36svh] flex-1"
        aria-label="Interactive cluster of glossy studio forms. Tap or click to scatter them."
      >
        <HeroScene />
      </div>
    </section>
  );
}
