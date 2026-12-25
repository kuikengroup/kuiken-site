type BackgroundGlowProps = {
  className?: string;
};

export default function BackgroundGlow({ className = "" }: BackgroundGlowProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full bg-gold/14 blur-[110px] ${className}`}
    />
  );
}
