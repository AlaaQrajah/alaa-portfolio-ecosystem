export function CyberMeshSvg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.18] dark:opacity-[0.22]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="cyber-mesh" width="64" height="64" patternUnits="userSpaceOnUse">
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            className="text-indigo-500/40 dark:text-cyan-400/25"
          />
          <circle
            cx="0"
            cy="0"
            r="1.5"
            className="fill-indigo-500/50 dark:fill-cyan-400/50"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#cyber-mesh)" />
    </svg>
  );
}

export default CyberMeshSvg;
