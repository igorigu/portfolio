import type { CSSProperties } from 'react'

/**
 * Ilustração abstrata de visualização de dados.
 * É puramente decorativa: não tem rótulos, valores nem eixos, para não ser lida como resultado real.
 */
const bars = [52, 74, 60, 96, 82, 118, 104, 136, 122, 150, 140, 168]
const points: [number, number][] = [
  [100, 128],
  [200, 96],
  [300, 70],
]

const delay = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

function SkeletonLine({ className = '' }: { className?: string }) {
  return <span className={`block h-2 rounded-full bg-line ${className}`} />
}

export function HeroVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-10 -z-10 rounded-full bg-accent/10 blur-3xl" />

      <div className="rounded-2xl border border-line bg-canvas-2/85 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
          </div>
          <SkeletonLine className="w-24" />
        </div>

        <div className="mb-4 space-y-2">
          <SkeletonLine className="w-32 bg-muted/40" />
          <SkeletonLine className="w-20" />
        </div>

        <svg viewBox="0 0 400 220" className="h-auto w-full" role="presentation">
          <defs>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[40, 90, 140, 190].map((y) => (
            <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#263449" strokeDasharray="3 6" />
          ))}

          {bars.map((height, i) => (
            <rect
              key={i}
              x={8 + i * 33}
              y={210 - height}
              width="18"
              height={height}
              rx="3"
              fill="#3B82F6"
              fillOpacity="0.07"
            />
          ))}

          <path
            className="chart-fade"
            style={delay(1.2)}
            d="M0,170 C40,160 60,120 100,128 S160,90 200,96 S260,60 300,70 S360,40 400,30 L400,220 L0,220 Z"
            fill="url(#hero-area)"
          />
          <path
            className="chart-line"
            pathLength={1}
            d="M0,192 C50,186 90,166 140,160 S240,142 280,132 S360,112 400,104"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            className="chart-line"
            pathLength={1}
            d="M0,170 C40,160 60,120 100,128 S160,90 200,96 S260,60 300,70 S360,40 400,30"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {points.map(([cx, cy], i) => (
            <g key={cx} className="chart-fade" style={delay(1.3 + i * 0.15)}>
              <circle cx={cx} cy={cy} r="9" fill="#3B82F6" fillOpacity="0.15" />
              <circle cx={cx} cy={cy} r="4" fill="#0B0F19" stroke="#60A5FA" strokeWidth="2" />
            </g>
          ))}
        </svg>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2.5 rounded-lg border border-line/80 bg-surface/50 p-3">
              <SkeletonLine className="w-10 bg-muted/30" />
              <SkeletonLine className={`h-3 ${i === 1 ? 'w-14 bg-accent/50' : 'w-12'}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-8 -left-6 hidden rounded-xl border border-line bg-canvas-2/95 p-4 shadow-xl shadow-black/40 sm:block">
        <svg viewBox="0 0 64 64" className="size-16" role="presentation">
          <circle cx="32" cy="32" r="24" fill="none" stroke="#263449" strokeWidth="8" />
          <circle
            cx="32"
            cy="32"
            r="24"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="8"
            strokeDasharray="90 151"
            transform="rotate(-90 32 32)"
          />
          <circle
            cx="32"
            cy="32"
            r="24"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.5"
            strokeWidth="8"
            strokeDasharray="34 151"
            strokeDashoffset="-94"
            transform="rotate(-90 32 32)"
          />
        </svg>
      </div>

      <div className="absolute -right-4 -top-6 hidden items-end gap-1.5 rounded-lg border border-line bg-canvas-2/95 px-3 py-2.5 shadow-xl shadow-black/40 sm:flex">
        {[6, 10, 8, 14, 12, 18].map((h, i) => (
          <span key={i} className="w-1.5 rounded-sm bg-accent/70" style={{ height: `${h}px` }} />
        ))}
      </div>
    </div>
  )
}
