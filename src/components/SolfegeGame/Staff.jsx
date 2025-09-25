export default function Staff({
  width = 360,
  height = 160,
  children,
  debug = false,
  isCleDeSol,
}) {
  const padding = 20;
  const staffTop = 40;
  const lineSpacing = 10;
  const lines = Array.from({ length: 5 }, (_, i) => staffTop + i * lineSpacing);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-md mx-auto">
      <rect x="0" y="0" width={width} height={height} fill="transparent" />

      {debug && (
        <g>
          {Array.from(
            { length: Math.floor(height / 10) },
            (_, i) => i * 10
          ).map((y) => (
            <line
              key={y}
              x1={0}
              x2={width}
              y1={y}
              y2={y}
              stroke="red"
              strokeDasharray="2,2"
              strokeWidth={0.5}
            />
          ))}
        </g>
      )}

      {lines.map((y, i) => (
        <line
          key={i}
          x1={padding}
          x2={width - padding}
          y1={y}
          y2={y}
          stroke="#111827"
          strokeWidth={1}
        />
      ))}
      {isCleDeSol ? (
        <text
          x={padding + 5}
          y={staffTop + 3 * lineSpacing}
          dominantBaseline="middle"
          fontSize={80}
          fontFamily="serif"
        >
          {"𝄞"}
        </text>
      ) : (
         <text
          x={padding + 5}
          y={staffTop + 3* lineSpacing-3}
          dominantBaseline="middle"
          fontSize={80}
          fontFamily="serif"
        >
          {"𝄢"}
        </text>
      )}

      {children}
    </svg>
  );
}
