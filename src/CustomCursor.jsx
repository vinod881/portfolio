import React, { useEffect, useRef, useState } from "react";

/**
 * CustomCursor
 * - Original style cursor effect:
 * - Smooth ambient cyan/blue/purple light glow tracking mouse smoothly
 * - Fine, delicate micro-particles emitted on mouse travel
 * - Auto-detects mobile devices / touch screens and cleanly deactivates
 * - NO circle or hard ring
 */
export default function CustomCursor() {
  const glowRef = useRef(null);
  const canvasRef = useRef(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect mobile touch devices (phones, tablets)
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles = [];
    let mouseX = -200;
    let mouseY = -200;
    let targetX = -200;
    let targetY = -200;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Spawn soft micro particles on mouse movement
      if (Math.random() < 0.6) {
        particles.push({
          x: mouseX + (Math.random() - 0.5) * 8,
          y: mouseY + (Math.random() - 0.5) * 8,
          size: Math.random() * 2.2 + 1.0,
          alpha: 0.65,
          color: Math.random() < 0.5 ? "91, 140, 255" : "139, 92, 246",
          vx: (Math.random() - 0.5) * 0.7,
          vy: (Math.random() - 0.5) * 0.7,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let animId;
    const render = () => {
      animId = requestAnimationFrame(render);

      // Smooth lag for soft glow
      targetX += (mouseX - targetX) * 0.15;
      targetY += (mouseY - targetY) * 0.15;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${targetX - 160}px, ${targetY - 160}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.02;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // On phones and touch screens, do not render cursor to keep native phone feel
  if (isTouch) return null;

  return (
    <>
      {/* Soft Blue/Purple Ambient Glow (tracks smoothly, no harsh circle) */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 w-80 h-80 rounded-full bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-cyan-500/5 blur-3xl pointer-events-none z-30 will-change-transform"
      />
      {/* Canvas for fine micro-particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-30"
      />
    </>
  );
}
