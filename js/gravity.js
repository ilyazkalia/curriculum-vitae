/**
 * Zero-dependency 2D Gravity & Collision Engine untuk Skill Chips
 * Mendukung drag-and-throw (mouse & touch), tabrakan antar-chip, Zero-G, dan Shake.
 */
export function createGravityArena(container, skills) {
  let bodies = [];
  let zeroG = false;
  let paused = false;
  let rafId = null;
  let draggedBody = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let pointerVx = 0;
  let pointerVy = 0;

  const GRAVITY = 0.42;
  const BOUNCE = 0.56;
  const FRICTION = 0.985;
  const ZERO_G_DRAG = 0.996;

  function buildChips() {
    container.innerHTML = "";
    bodies = [];

    const rect = container.getBoundingClientRect();
    const width = Math.max(rect.width, 320);

    skills.forEach((skill, idx) => {
      const el = document.createElement("div");
      el.className = "skill-chip";
      el.dataset.tone = skill.tone || "dark";
      el.textContent = skill.label;
      container.appendChild(el);

      const chipRect = el.getBoundingClientRect();
      const w = chipRect.width || 110;
      const h = chipRect.height || 38;

      // Sebar posisi awal di bagian atas arena
      const cols = Math.max(2, Math.floor((width - 40) / 145));
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const startX = Math.min(
        width - w - 12,
        Math.max(12, 24 + col * ((width - 48) / cols) + (Math.random() * 24 - 12))
      );
      const startY = 12 + row * 48 + Math.random() * 14;

      const body = {
        el,
        w,
        h,
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 3.2,
        vy: Math.random() * 1.5,
        angle: (Math.random() - 0.5) * 14,
        vAngle: (Math.random() - 0.5) * 1.2,
        isDragging: false
      };

      el.addEventListener("pointerdown", (e) => {
        if (paused) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);

        const arenaRect = container.getBoundingClientRect();
        const px = e.clientX - arenaRect.left;
        const py = e.clientY - arenaRect.top;

        draggedBody = body;
        body.isDragging = true;
        body.vx = 0;
        body.vy = 0;
        body.vAngle = 0;
        dragOffsetX = px - body.x;
        dragOffsetY = py - body.y;
        lastPointerX = px;
        lastPointerY = py;
        pointerVx = 0;
        pointerVy = 0;
        el.style.zIndex = "20";
      });

      bodies.push(body);
    });

    renderBodies();
  }

  function onPointerMove(e) {
    if (!draggedBody || paused) return;
    const arenaRect = container.getBoundingClientRect();
    const px = e.clientX - arenaRect.left;
    const py = e.clientY - arenaRect.top;

    pointerVx = (px - lastPointerX) * 0.85;
    pointerVy = (py - lastPointerY) * 0.85;
    lastPointerX = px;
    lastPointerY = py;

    draggedBody.x = Math.max(0, Math.min(arenaRect.width - draggedBody.w, px - dragOffsetX));
    draggedBody.y = Math.max(0, Math.min(arenaRect.height - draggedBody.h, py - dragOffsetY));
    draggedBody.angle = Math.max(-20, Math.min(20, pointerVx * 0.7));
  }

  function onPointerUp() {
    if (!draggedBody) return;
    draggedBody.isDragging = false;
    draggedBody.vx = Math.max(-22, Math.min(22, pointerVx));
    draggedBody.vy = Math.max(-22, Math.min(22, pointerVy));
    draggedBody.vAngle = Math.max(-6, Math.min(6, pointerVx * 0.25));
    draggedBody.el.style.zIndex = "";
    draggedBody = null;
  }

  function resolveCollisions() {
    const pad = 4;
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i];
        const b = bodies[j];

        const ax = a.x + a.w * 0.5;
        const ay = a.y + a.h * 0.5;
        const bx = b.x + b.w * 0.5;
        const by = b.y + b.h * 0.5;

        const dx = bx - ax;
        const dy = by - ay;
        const minW = (a.w + b.w) * 0.5 + pad;
        const minH = (a.h + b.h) * 0.5 + pad;

        if (Math.abs(dx) < minW && Math.abs(dy) < minH) {
          const overlapX = minW - Math.abs(dx);
          const overlapY = minH - Math.abs(dy);

          if (overlapX < overlapY) {
            const sign = dx >= 0 ? 1 : -1;
            const shift = overlapX * 0.5;
            if (!a.isDragging) a.x -= sign * shift;
            if (!b.isDragging) b.x += sign * shift;

            const tempVx = a.vx;
            if (!a.isDragging) a.vx = b.vx * 0.75 - sign * 0.35;
            if (!b.isDragging) b.vx = tempVx * 0.75 + sign * 0.35;
          } else {
            const sign = dy >= 0 ? 1 : -1;
            const shift = overlapY * 0.5;
            if (!a.isDragging) a.y -= sign * shift;
            if (!b.isDragging) b.y += sign * shift;

            const tempVy = a.vy;
            if (!a.isDragging) a.vy = b.vy * 0.68 - sign * 0.25;
            if (!b.isDragging) b.vy = tempVy * 0.68 + sign * 0.25;
            if (!a.isDragging) a.vAngle += (Math.random() - 0.5) * 0.5;
            if (!b.isDragging) b.vAngle += (Math.random() - 0.5) * 0.5;
          }
        }
      }
    }
  }

  function step() {
    if (!paused) {
      const width = container.clientWidth;
      const height = container.clientHeight;

      for (const b of bodies) {
        if (b.isDragging) continue;

        if (zeroG) {
          b.vx *= ZERO_G_DRAG;
          b.vy *= ZERO_G_DRAG;
          b.vx += (Math.random() - 0.5) * 0.06;
          b.vy += (Math.random() - 0.5) * 0.06;
        } else {
          b.vy += GRAVITY;
          b.vx *= FRICTION;
        }

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;
        b.vAngle *= 0.96;

        // Keep angle subtle when settled
        if (!zeroG && Math.abs(b.vy) < 0.3 && b.y + b.h >= height - 2) {
          b.angle *= 0.92;
        }

        // Wall bounds
        if (b.x < 6) {
          b.x = 6;
          b.vx = Math.abs(b.vx) * BOUNCE;
          b.vAngle += 0.6;
        } else if (b.x + b.w > width - 6) {
          b.x = Math.max(6, width - b.w - 6);
          b.vx = -Math.abs(b.vx) * BOUNCE;
          b.vAngle -= 0.6;
        }

        // Ceiling & floor bounds
        if (b.y < 6) {
          b.y = 6;
          b.vy = Math.abs(b.vy) * BOUNCE;
        } else if (b.y + b.h > height - 6) {
          b.y = Math.max(6, height - b.h - 6);
          b.vy = -Math.abs(b.vy) * BOUNCE;
          if (Math.abs(b.vy) < 0.65) b.vy = 0;
          b.vx *= 0.92;
        }
      }

      resolveCollisions();
      renderBodies();
    }

    rafId = requestAnimationFrame(step);
  }

  function renderBodies() {
    for (const b of bodies) {
      b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg)`;
    }
  }

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!paused) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        bodies.forEach((b) => {
          b.x = Math.min(b.x, Math.max(6, width - b.w - 6));
          b.y = Math.min(b.y, Math.max(6, height - b.h - 6));
        });
      }
    }, 120);
  });

  buildChips();
  rafId = requestAnimationFrame(step);

  return {
    toggleZeroG() {
      zeroG = !zeroG;
      if (zeroG) {
        bodies.forEach((b) => {
          b.vy = -(2 + Math.random() * 4);
          b.vx = (Math.random() - 0.5) * 4;
          b.vAngle = (Math.random() - 0.5) * 2.5;
        });
      }
      return zeroG;
    },
    shake() {
      bodies.forEach((b) => {
        b.vy = -(7 + Math.random() * 8);
        b.vx = (Math.random() - 0.5) * 14;
        b.vAngle = (Math.random() - 0.5) * 8;
      });
    },
    reset() {
      zeroG = false;
      buildChips();
    },
    setPaused(nextPaused) {
      paused = nextPaused;
      if (!paused) renderBodies();
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
    }
  };
}
