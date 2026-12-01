import { profile } from '../../data/profile'

/** Monograma tipográfico com as iniciais. */
export function Monogram({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-8 place-items-center rounded-md border border-line bg-surface font-mono text-[13px] font-semibold tracking-tight text-fg ${className}`}
    >
      <span>
        {profile.initials.charAt(0)}
        <span className="text-accent-soft">{profile.initials.slice(1)}</span>
      </span>
    </span>
  )
}
