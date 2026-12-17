// La ventana de la interfaz que se enciende cuando llega la señal
function HeroWindow() {
  return (
    <g>
      <rect
        x="380"
        y="10"
        width="200"
        height="200"
        rx="8"
        fill="none"
        strokeWidth="2.5"
        className="stroke-on-brand"
      />
      <text
        x="396"
        y="32"
        fontSize="13"
        letterSpacing="1"
        className="fill-on-brand-muted font-mono"
      >
        UI
      </text>
      <rect x="400" y="46" width="110" height="12" rx="3" className="signal-glow fill-on-brand" />
      <rect x="400" y="68" width="160" height="6" rx="3" className="fill-on-brand-muted" />
      <rect x="400" y="80" width="120" height="6" rx="3" className="fill-on-brand-muted" />
      <rect
        x="400"
        y="98"
        width="80"
        height="24"
        rx="3"
        className="signal-glow signal-delay-1 fill-brand-accent"
      />
      <rect
        x="400"
        y="145"
        width="160"
        height="24"
        rx="3"
        fill="none"
        strokeWidth="2"
        className="signal-glow signal-delay-2 stroke-on-brand"
      />
    </g>
  )
}

export default HeroWindow
