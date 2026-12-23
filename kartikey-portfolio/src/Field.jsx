export function Landscape() {
  return (
    <svg
      className="land"
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {Array.from({ length: 56 }, (_, i) => {
        const t = i / 55;
        return (
          <path
            key={i}
            d={`M-10 ${50 + t * 230} C240 ${260 - t * 120} 360 ${56 + t * 370} 680 ${180 + t * 88} S1050 ${-60 + 450 * t} 1450 ${130 - t * 120}`}
            stroke="currentColor"
            strokeDasharray="1.6 4"
            opacity={0.14 + 0.6 * (1 - t) ** 2}
            fill="none"
          />
        );
      })}
    </svg>
  );
}

export function Glyph({ index }) {
  return (
    <svg className="glyph" viewBox="-170 -95 340 190" aria-hidden="true">
      {Array.from({ length: 52 }, (_, i) => {
        const a = (i * Math.PI) / 26;
        return (
          <ellipse
            key={i}
            rx={31 + (index % 4) * 6}
            ry={12 + 6 * Math.cos(a * 3)}
            cx={78 * Math.cos(a)}
            cy={37 * Math.sin(a * (1 + (index % 3)))}
            transform={`rotate(${((index % 5) - 2) * 11}) rotate(${i * (3.46 + (index % 4) * 3.46)} ${78 * Math.cos(a)} ${37 * Math.sin(a * (1 + (index % 3)))})`}
            fill="none"
            stroke="currentColor"
            strokeWidth=".85"
          />
        );
      })}
    </svg>
  );
}
