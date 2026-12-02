export default function ScrollCue({ label = 'Scroll down', tone = 'dark' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none relative z-10 flex items-end gap-3">
      <span className="scroll-cue" />
      <span
        className={
          tone === 'dark'
            ? 'font-mono text-[0.62rem] uppercase tracking-[0.02em] text-cream-200/60'
            : 'font-mono text-[0.62rem] uppercase tracking-[0.02em] text-ink-500'
        }
      >
        {label}
      </span>
    </div>
  )
}
