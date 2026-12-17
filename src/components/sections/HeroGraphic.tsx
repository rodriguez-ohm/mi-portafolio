import HeroWindow from './HeroWindow'

// Cada pista une un pin del chip con la interfaz; el retraso escalona los pulsos
const traces = [
  { pinY: 80, d: 'M100 80 H190 L218 52 H380', pulse: 'signal-pulse' },
  { pinY: 110, d: 'M100 110 H380', pulse: 'signal-pulse signal-delay-1' },
  { pinY: 140, d: 'M100 140 H210 L227 157 H380', pulse: 'signal-pulse signal-delay-2' },
]

function HeroGraphic() {
  return (
    <svg viewBox="0 0 590 220" aria-hidden="true" className="h-auto w-full">
      {/* U1: el chip */}
      <rect
        x="10"
        y="55"
        width="90"
        height="110"
        rx="4"
        fill="none"
        strokeWidth="2"
        className="stroke-on-brand-muted"
      />
      <text x="24" y="78" fontSize="13" letterSpacing="1" className="fill-on-brand-muted font-mono">
        U1
      </text>
      <circle cx="22" cy="152" r="3" className="fill-on-brand-muted" />

      {/* Pistas: de los pines a la interfaz */}
      <g
        fill="none"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand-accent"
      >
        {traces.map((trace) => (
          <path key={trace.d} d={trace.d} />
        ))}
      </g>

      {/* Pulsos: la señal que recorre cada pista */}
      <g
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-on-brand"
      >
        {traces.map((trace) => (
          <path key={trace.d} d={trace.d} pathLength="100" className={trace.pulse} />
        ))}
      </g>

      <g className="fill-brand-accent">
        {traces.map((trace) => (
          <circle key={trace.d} cx="100" cy={trace.pinY} r="4" />
        ))}
      </g>

      {/* UI: la ventana */}
      <HeroWindow />
    </svg>
  )
}

export default HeroGraphic
