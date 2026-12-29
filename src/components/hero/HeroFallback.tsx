const PIECES = [
  "hero-fallback-orb hero-fallback-orb-lg hero-fallback-blue",
  "hero-fallback-orb hero-fallback-orb-md hero-fallback-paper",
  "hero-fallback-orb hero-fallback-orb-sm hero-fallback-blue",
  "hero-fallback-orb hero-fallback-orb-md hero-fallback-slate",
  "hero-fallback-orb hero-fallback-orb-sm hero-fallback-paper",
  "hero-fallback-pill hero-fallback-pill-lg hero-fallback-blue",
  "hero-fallback-pill hero-fallback-pill-md hero-fallback-paper",
  "hero-fallback-pill hero-fallback-pill-sm hero-fallback-slate",
  "hero-fallback-box hero-fallback-blue",
  "hero-fallback-box hero-fallback-paper",
  "hero-fallback-phone",
  "hero-fallback-orb hero-fallback-orb-sm hero-fallback-blue",
  "hero-fallback-pill hero-fallback-pill-md hero-fallback-blue",
  "hero-fallback-orb hero-fallback-orb-md hero-fallback-paper",
] as const;

export function HeroFallback() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      {PIECES.map((className, index) => (
        <span key={className + index} className={`hero-fallback-piece ${className}`} />
      ))}
    </div>
  );
}
