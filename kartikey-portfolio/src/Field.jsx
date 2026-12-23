import { useEffect, useRef } from "react";

export default function Field({ paused }) {
  const canvas = useRef(null),
    time = useRef(0);
  useEffect(() => {
    const el = canvas.current,
      c = el.getContext("2d");
    const { sin, cos, PI } = Math;
    let seed = 52;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dust = Array.from({ length: 2200 }, () => [
      random() * 960 - 480,
      random() * 960 - 480,
      random() ** 4,
    ]);
    const mesh = [];
    for (let i = 1; i < 158; i++) {
      const b = (PI * i) / 158;
      for (let j = 0; j < Math.floor(344 * sin(b)); j++) {
        const a = (2 * PI * j) / Math.floor(344 * sin(b));
        mesh.push([sin(b) * cos(a), cos(b), sin(b) * sin(a), b, a, random()]);
      }
    }
    const palette = Array.from(
      { length: 48 },
      (_, i) =>
        "rgb(" +
        Math.max(2, i * 6 - 133) +
        "," +
        Math.floor(13 + i * 4.6) +
        "," +
        Math.min(255, 38 + i * 9) +
        ")",
    );
    let frame,
      last = -100,
      visible = false;
    function draw(now) {
      if (!paused && visible) frame = requestAnimationFrame(draw);
      if (now - last < 40) return;
      if (!paused) time.current += Math.min(now - last, 60) * 0.00032;
      last = now;
      const t = time.current,
        angle = 0.78 + 0.24 * sin(t * 0.63),
        sc = el.width / 960;
      c.setTransform(sc, 0, 0, sc, el.width / 2, el.height / 2);
      c.clearRect(-480, -480, 960, 960);
      c.globalCompositeOperation = "lighter";
      for (const [x, y, q] of dust) {
        const r = Math.hypot(x, y);
        if (r < 256 || r > 478) continue;
        c.fillStyle =
          palette[Math.floor((4 + q * 36) * Math.min(1, (480 - r) / 140))];
        const size = 0.8 + q * 1.7;
        c.fillRect(x, y + 7 * sin(t + q * 11), size, size);
      }
      c.rotate(-0.44);
      for (const [x, y, z, b, a, q] of mesh) {
        // Corrugate each latitude, then tilt the surface towards the viewer.
        const wave = sin(3 * a + t + 4 * y) * (1 - y * y);
        const ripple = sin(b * 9 + wave * 3 + t + z * 3);
        const r =
          285 + 24 * wave + 14 * ripple + 9 * sin(5 * a - t * 2) * (1 - y * y);
        const yy = y * r + wave * 40 + 14 * sin(x * 6 + t * 2);
        const Y = yy * cos(angle) - z * r * sin(angle),
          Z = yy * sin(angle) + z * r * cos(angle);
        const band = (0.5 + 0.5 * cos(b * 12 + wave * 2 + t)) ** 3;
        const power =
          (0.37 + band * 0.73 + q * 0.23) *
          (Z < 0 ? 0.32 : 1) *
          (0.8 + 0.22 * ripple);
        c.fillStyle = palette[Math.min(47, Math.floor(power * 40))];
        const size = 1.1 + q * 1.25 + power * 0.94;
        c.fillRect(x * r, Y, size, size);
        if (q > 0.978) c.fillRect(x * r * 1.1, Y * 1.1, size * 0.7, size * 0.7);
      }
    }
    function restart() {
      cancelAnimationFrame(frame);
      el.height = el.width = Math.min(
        1800,
        Math.round(el.clientWidth * (window.devicePixelRatio || 1.5) * 1.4),
      );
      last = -100;
      draw(performance.now());
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    io.observe(el);
    window.addEventListener("resize", restart);
    restart();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", restart);
    };
  }, [paused]);
  return <canvas aria-hidden="true" ref={canvas} />;
}
