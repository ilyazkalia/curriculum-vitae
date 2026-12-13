/**
 * Living Background: Floating Champagne Dust Particles + Cursor Spotlight
 */
export function initLivingBackground(canvas, spotlightEl) {
  if (!canvas) return { setPaused() {} };

  const ctx = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;
  let mouseX = -9999;
  let mouseY = -9999;
  let paused = false;
  let rafId = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(55, Math.max(22, Math.floor((width * height) / 26000)));
    particles = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.15 - Math.random() * 0.25,
      r: 0.8 + Math.random() * 1.6,
      alpha: 0.15 + Math.random() * 0.35
    }));
  }

  function step() {
    if (!paused) {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        // Gentle repulsion near cursor
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          const force = (130 - dist) / 130;
          p.x += (dx / dist) * force * 0.9;
          p.y += (dy / dist) * force * 0.9;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 194, 117, ${p.alpha})`;
        ctx.fill();
      }
    }
    rafId = requestAnimationFrame(step);
  }

  window.addEventListener("pointermove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (spotlightEl) {
      spotlightEl.style.setProperty("--mx", `${mouseX}px`);
      spotlightEl.style.setProperty("--my", `${mouseY}px`);
    }
  });

  window.addEventListener("resize", resize);
  resize();
  rafId = requestAnimationFrame(step);

  return {
    setPaused(nextPaused) {
      paused = nextPaused;
      if (paused) ctx.clearRect(0, 0, width, height);
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
