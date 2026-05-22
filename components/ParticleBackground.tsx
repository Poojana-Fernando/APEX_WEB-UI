"use client";

import { useEffect, useRef } from "react";

const NAVBAR_HEIGHT = 80;
const HEX_SIZE = 26;

type Hex = {
  col: number;
  row: number;
  cx: number;
  cy: number;
};

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const mouse = { x: -9999, y: -9999, active: false };

    let width = 0;
    let height = 0;
    let animationFrame = 0;
    let time = 0;
    let hexes: Hex[] = [];

    // Flat-top hexagon geometry — tiles perfectly with offset columns.
    const horizStep = HEX_SIZE * 1.5;
    const vertStep = Math.sqrt(3) * HEX_SIZE;

    // Radius (in pixels) within which hex edges receive cyan glow falloff.
    const glowRadius = HEX_SIZE * 3.6;

    const drawHexPath = (cx: number, cy: number, size: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i += 1) {
        const angle = (Math.PI / 180) * (60 * i);
        const px = cx + size * Math.cos(angle);
        const py = cy + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
    };

    const buildGrid = () => {
      hexes = [];
      const cols = Math.ceil(width / horizStep) + 3;
      const rows = Math.ceil(height / vertStep) + 3;

      for (let col = -1; col < cols; col += 1) {
        const isOddCol = ((col % 2) + 2) % 2 === 1;
        const yOffset = isOddCol ? vertStep / 2 : 0;
        for (let row = -1; row < rows; row += 1) {
          const cx = col * horizStep;
          const cy = row * vertStep + yOffset;
          hexes.push({ col, row, cx, cy });
        }
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = Math.max(window.innerHeight - NAVBAR_HEIGHT, 1);

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      buildGrid();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.012;

      // When cursor is off-canvas, the glow cluster drifts gently on its own.
      const focusX = mouse.active
        ? mouse.x
        : width * 0.5 + Math.sin(time * 0.35) * width * 0.32;
      const focusY = mouse.active
        ? mouse.y
        : height * 0.5 + Math.cos(time * 0.28) * height * 0.28;

      // Locate the hex whose center is closest to the focus point.
      let centerHex: Hex | null = null;
      let minDistSq = Infinity;
      for (const h of hexes) {
        const dx = h.cx - focusX;
        const dy = h.cy - focusY;
        const dSq = dx * dx + dy * dy;
        if (dSq < minDistSq) {
          minDistSq = dSq;
          centerHex = h;
        }
      }

      const pulse = 0.85 + 0.15 * Math.sin(time * 2.4);

      // First pass: draw subtle dark grid edges (no fills, transparent interiors).
      ctx.strokeStyle = "rgba(40, 40, 40, 0.45)";
      ctx.lineWidth = 0.6;
      for (const h of hexes) {
        drawHexPath(h.cx, h.cy, HEX_SIZE - 1);
        ctx.stroke();
      }

      // Second pass: cyan edge glow that fades smoothly with distance from cluster center.
      if (centerHex) {
        for (const h of hexes) {
          const dx = h.cx - centerHex.cx;
          const dy = h.cy - centerHex.cy;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d >= glowRadius) continue;

          // Quadratic falloff: bright near center, fades to zero at glowRadius.
          const t = 1 - d / glowRadius;
          const intensity = t * t * pulse;
          if (intensity < 0.03) continue;

          ctx.save();
          ctx.shadowColor = `rgba(0, 212, 255, ${0.55 * intensity})`;
          ctx.shadowBlur = 6 + intensity * 8;
          ctx.strokeStyle = `rgba(0, 220, 255, ${Math.min(1, 0.9 * intensity + 0.1 * t)})`;
          ctx.lineWidth = 0.8 + intensity * 0.8;
          drawHexPath(h.cx, h.cy, HEX_SIZE - 1);
          ctx.stroke();
          ctx.restore();
        }
      }
    };

    const loop = () => {
      tick();
      animationFrame = window.requestAnimationFrame(loop);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY - NAVBAR_HEIGHT;
      mouse.active = mouse.y >= 0;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    resize();
    loop();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-x-0 top-20 z-0"
      aria-hidden="true"
    />
  );
}
