export function LogoMark({ size = 32, className = "" }: { size?: number; className?: string }) {
  // A simple geometric mark: a vertical line (the "lane") inside a circle (the "selah" — pause).
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      aria-label="Selah Lane"
      fill="none"
    >
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" opacity="0.85" />
      <line x1="32" y1="14" x2="32" y2="50" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="32" cy="32" r="3" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 text-foreground ${className}`}>
      <LogoMark size={24} className="text-foreground/85" />
      <span className="font-display text-[17px] tracking-[0.20em] uppercase">
        Selah
      </span>
    </div>
  );
}

export function FooterAttribution() {
  return (
    <div className="text-center text-[11px] text-muted-foreground/70 mt-8 mb-4 leading-relaxed">
      Built by{" "}
      <a
        href="https://www.lanedigitalworks.com"
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline transition-colors"
        data-testid="link-attribution"
      >
        Lane Digital Works
      </a>
    </div>
  );
}
