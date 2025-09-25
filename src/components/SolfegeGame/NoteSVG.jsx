import { NOTE_POSITIONS } from './data'
import { NOTE_POSITIONS_FA } from './data'

export default function NoteSVG({ note, x = 180, debug = false, isCleDeSol}) {
  const positions = isCleDeSol ? NOTE_POSITIONS : NOTE_POSITIONS_FA;
  const y = positions[note]
  if (!y) return null

  const headRx = 8
  const headRy = 6
  const stemHeight = 30

  const ledgerLines = []

  if (y >= 90) {
    for (let lineY = 90; lineY <= y; lineY += 10) {
      ledgerLines.push(lineY)
    }
  }

  // Notes au-dessus de la portée (La et plus haut)
  // La première ligne auxiliaire est pour le La à y=30.
  if (y <= 30) {
    for (let lineY = 30; lineY >= y; lineY -= 10) {
      ledgerLines.push(lineY)
    }
  }

  return (
    <g>
      {/* Lignes auxiliaires */}
      {ledgerLines.map((ly, i) => (
        <line
          key={i}
          x1={x - 18}
          x2={x + 18}
          y1={ly}
          y2={ly}
          stroke="#111827"
          strokeWidth={1}
        />
      ))}

      {/* Tête de note */}
      <ellipse
        cx={x}
        cy={y}
        rx={headRx}
        ry={headRy}
        fill="#111827"
        transform={`rotate(-20 ${x} ${y})`}
      />

      {/* Hampe */}
      <line
        x1={x + headRx - 2}
        y1={y}
        x2={x + headRx - 2}
        y2={y - stemHeight}
        stroke="#111827"
        strokeWidth={1.8}
      />

      {/* Mode debug */}
      {debug && (
        <text x={x + 25} y={y + 5} fontSize={12} fill="blue">
          {note} ({y})
        </text>
      )}
    </g>
  )
}