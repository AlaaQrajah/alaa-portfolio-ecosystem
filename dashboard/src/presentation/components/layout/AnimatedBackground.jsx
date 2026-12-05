import CyberMeshSvg from '../../assets/CyberMeshSvg';

export function AnimatedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-alabaster dark:bg-obsidian transition-colors duration-500"
      aria-hidden="true"
    >
      {/* Pattern Overlay: Dot-Matrix in Light Mode, Cyber-Grid in Dark Mode */}
      <div className="absolute inset-0 dot-matrix-bg dark:opacity-0 opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 cyber-grid-bg opacity-0 dark:opacity-100 transition-opacity duration-500" />
      <div className="hidden dark:block">
        <CyberMeshSvg />
      </div>

      {/* Soft Radial Ambient Glow Orbs */}
      <div className="absolute -top-36 start-[-10%] h-[460px] w-[460px] rounded-full bg-sky-400/20 dark:bg-cyan-500/20 blur-[120px] animate-float-slow" />
      <div
        className="absolute top-1/3 end-[-8%] h-[440px] w-[440px] rounded-full bg-indigo-400/20 dark:bg-indigo-500/20 blur-[130px] animate-float-slow"
        style={{ animationDelay: '-4s' }}
      />
      <div className="absolute -bottom-40 start-1/3 h-[380px] w-[380px] rounded-full bg-cyan-300/15 dark:bg-blue-600/15 blur-[120px] animate-pulse-glow" />
    </div>
  );
}

export default AnimatedBackground;
