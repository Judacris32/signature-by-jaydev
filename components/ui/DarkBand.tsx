/** Deep ink background with soft accent glows and two sweeping lines. Stays dark in both themes. */
export function DarkBand({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#0C0C10] ${flip ? '-scale-x-100' : ''}`}>
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-accent/25 blur-[130px]" />
      <div className="absolute -bottom-48 -right-40 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[130px]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none">
        <path d="M-40 620C260 520 420 760 760 640S1240 380 1500 470" stroke="white" strokeOpacity="0.07" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d="M-40 700C300 600 520 820 840 700S1260 470 1500 560" stroke="white" strokeOpacity="0.05" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
