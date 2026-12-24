import React, { useEffect, useRef } from 'react';

// Particle positions live in CSS pixels. Scroll and cursor velocity stir the same field.
export default function Breeze({ progress, disabled }) {
  const canvas = useRef(null);
  useEffect(() => {
    if (disabled) return;
    const node = canvas.current,
      ctx = node.getContext('2d');
    if (!ctx) return;
    const rand = Math.random,
      tau = 2 * Math.PI;
    let width,
      height,
      frame,
      last = 0,
      clock = 0,
      previous = progress.current,
      wind = 0,
      ring = [];
    let pointer = { x: -500, y: -500 },
      trail = [],
      particles = [],
      bursts = [];
    function resize() {
      const scale = Math.min(devicePixelRatio || 1, 1.6);
      width = node.clientWidth;
      height = node.clientHeight;
      node.width = Math.round(width * scale);
      node.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      particles = Array.from({ length: width < 700 ? 44 : 78 }, () => ({
        x: rand(),
        y: rand(),
        z: rand(),
        a: rand() * tau,
        b: rand(),
      }));
    }
    function onMove(e) {
      if (e.pointerType !== 'mouse') return;
      const x = e.clientX,
        y = e.clientY;
      if (Math.hypot(pointer.x - x, pointer.y - y) > 14) {
        trail.push({ x, y, life: 1, a: rand() * tau });
        if (trail.length > 14) trail.shift();
      }
      pointer = { x, y };
    }
    function gust(e) {
      if (e.target.closest('button,a,dialog,summary')) return;
      const x = e.clientX,
        y = e.clientY;
      if (y > height * 0.7) ring.push({ x, y, life: 1 });
      for (let i = 0; i < 16; i++) bursts.push({ x, y, a: rand() * tau, s: rand() * 5 + 1, life: 1 });
    }
    function flower(x, y, r, a, kind, tint) {
      if (r <= 0) return;
      if (kind === 1 || kind === 3) {
        ctx.fillStyle = kind === 1 ? '#e5fc90' : '#ffffff';
        ctx.shadowBlur = kind === 1 ? 10 : 3;
        ctx.shadowColor = kind === 1 ? '#81a924' : '#8392a6';
        ctx.beginPath();
        ctx.arc(x, y, r * 0.51, 0, tau);
        ctx.fill();
        ctx.shadowBlur = 0;
        return;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.scale((0.62 + 0.36 * Math.cos(a * 1.7)) * r, r);
      ctx.fillStyle = kind === 0 ? (tint ? '#de7288' : '#fa9eb1') : tint ? '#c35822' : '#e69427';
      ctx.beginPath();
      ctx.moveTo(0, 1.23);
      ctx.bezierCurveTo(-1.45, 0.05, -0.8, -1.55, 0, kind === 0 ? -0.77 : -1.25);
      ctx.bezierCurveTo(0.9, -1.45, 1.12, -0.12, 0, 1.23);
      ctx.fill();
      ctx.fillStyle = kind === 0 ? '#b1485b' : '#a13116';
      ctx.globalAlpha *= 0.35;
      ctx.beginPath();
      ctx.moveTo(0, 1.2);
      ctx.quadraticCurveTo(-0.56, 0.04, 0, -0.8);
      ctx.fill();
      ctx.restore();
    }
    const kinds = [0, 0, 1, 1, 2, 3];
    function draw(now) {
      const dt = Math.min(2, (now - last) / 16.67) || 1;
      last = now;
      clock += dt;
      const p = progress.current,
        kind = kinds[Math.round(p)];
      wind = Math.max(-26, Math.min(26, wind * Math.pow(0.935, dt) + (p - previous) * 65));
      previous = p;
      ctx.clearRect(0, 0, width, height);
      for (const d of particles) {
        const a = d.a + clock * 0.015,
          dx = d.x * width - pointer.x,
          dy = d.y * height - pointer.y;
        const force = Math.max(0, 1 - Math.hypot(dx, dy) / 114);
        const season = kinds[Math.floor(p) + (d.b < p % 1 ? 1 : 0)];
        d.x =
          (d.x +
            1 +
            (dt * (Math.sin(a) * 0.31 - 0.27 * d.b + wind * (0.25 + 0.94 * d.z) + dx * force * 0.033)) /
              width) %
          1;
        d.y =
          (d.y +
            1 +
            (dt *
              ((season === 1 ? -0.27 : 0.43) * (0.6 + d.b) * (0.6 + d.z) +
                dy * force * 0.033 +
                wind * Math.sin(a) * 0.22)) /
              height) %
          1;
        const x = d.x * width,
          y = d.y * height;
        ctx.globalAlpha =
          (0.42 + 0.48 * d.z) * (x < width * (width < 760 ? 0.92 : 0.52) && y < height * 0.79 ? 0.37 : 1);
        if (season === 1) ctx.globalAlpha *= 0.66 + 0.34 * Math.sin(a * 3);
        flower(x, y, 1.3 + d.z ** 3 * (width < 760 ? 6 : 10), a + wind * 0.04, season, d.b < 0.5);
      }
      // Curved, tapered wind strokes during a page turn only.
      if (Math.abs(wind) > 2) {
        for (let j = 0; j < 4; j++) {
          const sign = Math.sign(wind),
            offset = ((p * 1.45 + j * 0.29) % 1) * 1.7 - 0.35;
          const x = offset * width,
            y = height * (0.19 + 0.19 * j);
          ctx.globalAlpha = Math.min(0.48, (Math.abs(wind) - 2) / 38);
          ctx.strokeStyle = '#fffdfa';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x - sign * width * 0.34, y + 28);
          ctx.bezierCurveTo(x - sign * width * 0.16, y - 49, x, y + 54, x + sign * width * 0.17, y - 17);
          ctx.stroke();
        }
      }
      for (const d of trail) {
        d.life -= 0.042 * dt;
        d.y += 0.52 * dt;
        ctx.globalAlpha = Math.max(0, d.life * 0.58);
        flower(d.x, d.y, 4.6 * d.life, d.a + d.life, kind, true);
      }
      for (const d of bursts) {
        d.x += Math.cos(d.a) * d.s * dt;
        d.y += (Math.sin(d.a) * d.s + 0.4) * dt;
        d.s *= 0.97;
        d.life -= dt * 0.016;
        ctx.globalAlpha = Math.max(0, d.life);
        flower(d.x, d.y, 7 * d.life, d.a + clock * 0.04, kind, false);
      }
      for (const d of ring) {
        d.life -= 0.019 * dt;
        ctx.globalAlpha = Math.max(0, d.life * 0.58);
        ctx.strokeStyle = '#fafaf0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, 120 * (1 - d.life), 25 * (1 - d.life), 0, 0, tau);
        ctx.stroke();
      }
      ring = ring.filter((v) => v.life > 0);
      trail = trail.filter((v) => v.life > 0);
      bursts = bursts.filter((v) => v.life > 0);
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    }
    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', gust);
    return () => {
      cancelAnimationFrame(frame);
      ctx.clearRect(0, 0, width, height);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', gust);
    };
  }, [progress, disabled]);
  return <canvas className="breeze" ref={canvas} aria-hidden="true" />;
}
