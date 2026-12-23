export default function AnimatedGridBg() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle drifting engineering grid */}
      <div className="workspace-grid absolute inset-0 opacity-90" />

      {/* Restrained emerald atmospheric top light */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 45% at 50% -10%, rgba(0, 230, 118, 0.085) 0%, rgba(128, 203, 196, 0.025) 45%, transparent 75%)',
        }}
      />

      {/* Soft edge vignette for depth without harsh contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, transparent 55%, rgba(8, 11, 10, 0.68) 100%)',
        }}
      />
    </div>
  );
}
