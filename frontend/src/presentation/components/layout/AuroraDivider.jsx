export function AuroraDivider() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div
        className="relative h-px w-full"
        style={{
          background:
            'linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent-secondary) 45%, transparent), transparent)',
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-1.5 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full blur-sm"
          style={{
            background:
              'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
            opacity: 0.55,
          }}
        />
      </div>
    </div>
  );
}

export default AuroraDivider;
