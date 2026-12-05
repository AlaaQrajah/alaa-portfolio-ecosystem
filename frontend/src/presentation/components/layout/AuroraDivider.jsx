export function AuroraDivider() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-cyan-500/35 to-transparent">
        <div className="absolute left-1/2 top-1/2 h-1.5 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-cyan-400/50 to-indigo-500/50 blur-sm" />
      </div>
    </div>
  );
}

export default AuroraDivider;
