import { useEffect, useRef } from "react";

/**
 * Animated network topology: drifting nodes, links between nearby nodes,
 * and small "packets" travelling along those links.
 */
export default function NetworkCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, dpr, nodes, packets, raf;
    let c = {};
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      for (const k of ["link", "node", "core", "packet"]) c[k] = cs.getPropertyValue(`--net-${k}`).trim().replace(/ +/g, ", ");
    };
    readColors();
    const themeObserver = new MutationObserver(() => { readColors(); if (reduced) draw(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const LINK = 160;

    const setup = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(24, (w * h) / 13000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() < 0.15 ? 3.2 : 1.8, // a few "core" routers
      }));
      packets = [];
    };

    const spawnPacket = () => {
      const a = nodes[(Math.random() * nodes.length) | 0];
      let best = null, bestD = LINK;
      for (const b of nodes) {
        if (b === a) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < bestD && Math.random() < 0.6) { best = b; bestD = d; }
      }
      if (best) packets.push({ a, b: best, t: 0, speed: 0.008 + Math.random() * 0.01 });
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        if (!reduced) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
      }

      // links
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${c.link}, ${0.45 * (1 - d / LINK)})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }

      // nodes
      for (const n of nodes) {
        ctx.fillStyle = n.r > 3 ? `rgba(${c.core}, 0.9)` : `rgba(${c.node}, 0.7)`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
      }

      // packets
      if (!reduced) {
        if (packets.length < 14 && Math.random() < 0.08) spawnPacket();
        packets = packets.filter((p) => p.t <= 1);
        for (const p of packets) {
          p.t += p.speed;
          const x = p.a.x + (p.b.x - p.a.x) * p.t;
          const y = p.a.y + (p.b.y - p.a.y) * p.t;
          ctx.fillStyle = `rgba(${c.packet}, 0.95)`;
          ctx.shadowColor = `rgba(${c.packet}, 0.9)`;
          ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
          ctx.shadowBlur = 0;
        }
        raf = requestAnimationFrame(draw);
      }
    };

    setup();
    draw();
    const onResize = () => { setup(); if (reduced) draw(); };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); themeObserver.disconnect(); window.removeEventListener("resize", onResize); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
