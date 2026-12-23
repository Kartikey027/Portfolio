import { useRef, useEffect } from "react";

// Sample a tube around a trefoil curve, with a depth buffer per character.
function sculpture() {
  const { sin, cos, hypot, PI } = Math;
  const points = [];
  for (let i = 0; i < 480; i++) {
    const a = (2 * PI * i) / 480,
      r = 1.76 + 0.64 * cos(3 * a),
      dr = -1.92 * sin(3 * a);
    const x = r * cos(2 * a),
      y = r * sin(2 * a),
      z = 0.85 * sin(3 * a);
    const dx = dr * cos(2 * a) - 2 * y,
      dy = dr * sin(2 * a) + 2 * x,
      dz = 2.55 * cos(3 * a);
    const len = hypot(dx, dy, dz),
      l = hypot(dx, dy);
    for (let j = 0; j < 80; j++) {
      const b = (j * PI) / 40;
      const u = (cos(b) * dy) / l + (sin(b) * dx * dz) / (len * l);
      const v = (-cos(b) * dx) / l + (sin(b) * dy * dz) / (len * l);
      const w = (-sin(b) * l) / len;
      points.push([x + 0.52 * u, y + 0.52 * v, z + 0.52 * w, u, v, w]);
    }
  }
  return points;
}

export function Sculpture({ paused }) {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current.getContext("2d");
    const points = sculpture(),
      chars = "·:;+=x%#@",
      colors = [
        "#147953",
        "#13a874",
        "#10c57c",
        "#13d889",
        "#2eef96",
        "#53ffa8",
        "#89ffc8",
        "#b3ffe1",
        "#efffff",
      ];
    const depth = new Float32Array(100 * 32),
      light = new Uint8Array(depth.length);
    let timer,
      t = 2.4;
    function draw() {
      const a = 0.45 * Math.sin(t),
        b = 0.37 + 0.56 * Math.cos(0.72 * t);
      const ca = Math.cos(a),
        sa = Math.sin(a),
        cb = Math.cos(b),
        sb = Math.sin(b);
      depth.fill(-10);
      for (const [x, y, z, u, v, w] of points) {
        const yy = y * ca - z * sa,
          zz = y * sa + z * ca,
          Z = zz * cb - x * sb;
        const k =
          Math.floor(16 + yy * 5.2) * 100 +
          Math.floor(50 + (x * cb + zz * sb) * 10.4);
        if (Z <= depth[k]) continue;
        depth[k] = Z;
        const n = (v * sa + w * ca) * cb - u * sb;
        light[k] = Math.max(
          0,
          Math.min(
            8,
            Math.round(2.2 + 4 * n - 3 * (v * ca - w * sa) - 2 * u + 0.44 * Z),
          ),
        );
      }
      c.clearRect(0, 0, 1200, 768);
      c.font = "bold 20px monospace";
      for (let i = 0; i < depth.length; i++)
        if (depth[i] > -10) {
          c.fillStyle = colors[light[i]];
          c.fillText(
            chars[light[i]],
            (i % 100) * 12,
            Math.floor(i / 100) * 24 + 20,
          );
        }
      t += 0.035;
    }
    draw();
    if (!paused) timer = setInterval(draw, 65);
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <canvas
      className="ascii"
      ref={ref}
      width="1200"
      height="768"
      aria-hidden="true"
    />
  );
}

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
