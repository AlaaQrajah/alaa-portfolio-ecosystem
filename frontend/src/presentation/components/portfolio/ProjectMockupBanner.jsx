import { BookOpen, Gamepad2, ShoppingBag, Sparkles } from 'lucide-react';

function WireframePreview({ category }) {
  const frameStyle = {
    borderTopLeftRadius: 'var(--radius-button)',
    borderTopRightRadius: 'var(--radius-button)',
    borderColor: 'var(--card-border)',
    backgroundColor: 'color-mix(in srgb, var(--bg-primary) 72%, transparent)',
  };

  if (category === 'fullstack') {
    return (
      <div
        className="pointer-events-none absolute inset-x-6 bottom-3 top-11 border border-b-0 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]"
        style={frameStyle}
      >
        <div className="flex items-center justify-between mb-2">
          <div
            className="flex items-center gap-1.5 text-[10px] font-bold"
            style={{ color: 'var(--accent-secondary)' }}
          >
            <ShoppingBag className="h-3 w-3" />
            <span>STOREFRONT UI</span>
          </div>
          <span
            className="h-2 w-10 rounded-full"
            style={{ backgroundColor: 'color-mix(in srgb, var(--accent-primary) 45%, transparent)' }}
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((cell) => (
            <div
              key={cell}
              className="theme-surface-soft p-1.5 space-y-1"
            >
              <div
                className="h-6 rounded"
                style={{
                  background:
                    'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 35%, transparent), color-mix(in srgb, var(--accent-secondary) 28%, transparent))',
                }}
              />
              <div
                className="h-1.5 w-3/4 rounded"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--text-secondary) 35%, transparent)',
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'ui') {
    return (
      <div
        className="pointer-events-none absolute inset-x-6 bottom-3 top-11 border border-b-0 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]"
        style={frameStyle}
      >
        <div className="flex items-center justify-between mb-2">
          <div
            className="flex items-center gap-1.5 text-[10px] font-bold"
            style={{ color: 'var(--accent-secondary)' }}
          >
            <BookOpen className="h-3 w-3" />
            <span>LMS MODULES</span>
          </div>
          <span className="text-[9px] font-mono" style={{ color: 'var(--accent-secondary)' }}>
            85%
          </span>
        </div>
        <div className="space-y-1.5">
          <div
            className="h-2 w-full rounded-full overflow-hidden"
            style={{ backgroundColor: 'color-mix(in srgb, var(--bg-surface) 55%, transparent)' }}
          >
            <div
              className="h-full w-4/5 rounded-full"
              style={{
                background: 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
              }}
            />
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className="h-6 theme-surface-soft" />
            <div className="h-6 theme-surface-soft" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-x-6 bottom-3 top-11 border border-b-0 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]"
      style={frameStyle}
    >
      <div className="flex items-center justify-between mb-2">
        <div
          className="flex items-center gap-1.5 text-[10px] font-bold"
          style={{ color: 'var(--accent-secondary)' }}
        >
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>GAME HUB</span>
        </div>
        <Sparkles className="h-3 w-3" style={{ color: 'var(--accent-secondary)' }} />
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        <div
          className="col-span-2 h-11 rounded border"
          style={{
            borderColor: 'var(--card-border)',
            background:
              'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 35%, transparent), color-mix(in srgb, var(--accent-secondary) 25%, transparent))',
          }}
        />
        <div className="h-11 theme-surface-soft" />
        <div className="h-11 theme-surface-soft" />
      </div>
    </div>
  );
}

export function ProjectMockupBanner({ category, imageUrl, index = 0, children }) {
  const bannerBackground =
    index % 2 === 0
      ? 'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 24%, var(--bg-primary)), color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary)))'
      : 'linear-gradient(135deg, color-mix(in srgb, var(--bg-surface) 50%, var(--bg-primary)), color-mix(in srgb, var(--accent-secondary) 18%, var(--bg-primary)))';

  return (
    <div
      style={{
        background: bannerBackground,
        borderColor: 'var(--card-border)',
      }}
      className="group relative flex h-44 flex-col justify-between overflow-hidden p-5 border-b theme-transition"
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <WireframePreview category={category} />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

export default ProjectMockupBanner;
