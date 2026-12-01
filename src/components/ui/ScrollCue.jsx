export default function ScrollCue({ label = 'Scroll to explore' }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-10 hidden w-full justify-center pb-7 pt-3 sm:flex"
    >
      <div className="flex flex-col items-center gap-2">
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-steel-500">
          {label}
        </span>
        <span className="scroll-cue" />
      </div>
    </div>
  )
}
