/**
 * 9:16 Vertical Stacked Clip Deck (Showreel Interaktif)
 * Mendukung auto-advance, progress bar, ambient glow sync, mute toggle, swipe & keyboard.
 */
export function createClipDeck(stackEl, clips, options = {}) {
  if (!stackEl || !clips || clips.length === 0) return null;

  const { glowEl, counterEl, prevBtn, nextBtn, muteBtn } = options;
  let activeIndex = 0;
  let isMuted = true;
  let cards = [];
  let videos = [];
  let segFills = [];
  let startX = 0;
  let isPointerDown = false;

  function build() {
    stackEl.innerHTML = "";
    cards = [];
    videos = [];

    clips.forEach((clip, idx) => {
      const card = document.createElement("article");
      card.className = "clip-card";
      card.innerHTML = `
        <div class="clip-progress-track">
          ${clips
            .map(
              (_, sIdx) => `
            <div class="clip-progress-seg" data-seg="${sIdx}">
              <div class="clip-progress-fill"></div>
            </div>`
            )
            .join("")}
        </div>
        <video class="clip-video" src="${clip.videoUrl}" playsinline muted preload="metadata"></video>
        <div class="clip-overlay">
          <div class="clip-series-row">
            <span class="clip-series" style="color:${clip.accentHex || "#E2C275"}">${clip.series}</span>
            <span class="clip-tag">${clip.tag}</span>
          </div>
          <h3 class="clip-title">${clip.title}</h3>
          <p class="clip-caption">${clip.caption}</p>
        </div>
      `;

      const video = card.querySelector("video");
      video.muted = isMuted;

      video.addEventListener("timeupdate", () => {
        if (idx !== activeIndex || !video.duration) return;
        const pct = Math.min(100, (video.currentTime / video.duration) * 100);
        const activeFill = segFills[idx]?.[idx];
        if (activeFill) activeFill.style.width = `${pct.toFixed(1)}%`;
      });

      video.addEventListener("ended", () => {
        if (idx === activeIndex) next();
      });

      // Click on active card to toggle play/pause or advance on tap right
      card.addEventListener("click", (e) => {
        if (idx !== activeIndex) {
          goTo(idx);
          return;
        }
        const rect = card.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width;
        if (relX < 0.25) prev();
        else if (relX > 0.75) next();
        else {
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        }
      });

      stackEl.appendChild(card);
      cards.push(card);
      videos.push(video);
      segFills.push(Array.from(card.querySelectorAll(".clip-progress-fill")));
    });

    updateState();
  }

  function updateState() {
    const total = clips.length;
    const prevIdx = (activeIndex - 1 + total) % total;
    const nextIdx = (activeIndex + 1) % total;

    cards.forEach((card, idx) => {
      card.classList.remove("is-active", "is-next", "is-prev", "is-hidden");
      if (idx === activeIndex) card.classList.add("is-active");
      else if (idx === nextIdx) card.classList.add("is-next");
      else if (idx === prevIdx) card.classList.add("is-prev");
      else card.classList.add("is-hidden");

      // Sync progress bars
      const segs = card.querySelectorAll(".clip-progress-seg");
      segs.forEach((seg, sIdx) => {
        seg.classList.toggle("is-done", sIdx < activeIndex);
        const fill = seg.querySelector(".clip-progress-fill");
        if (sIdx !== activeIndex) {
          fill.style.width = sIdx < activeIndex ? "100%" : "0%";
        }
      });
    });

    videos.forEach((vid, idx) => {
      vid.muted = isMuted;
      if (idx === activeIndex) {
        vid.currentTime = 0;
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });

    const activeClip = clips[activeIndex];
    if (glowEl && activeClip?.ambientColor) {
      glowEl.style.background = activeClip.ambientColor;
    }
    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
  }

  function next() {
    activeIndex = (activeIndex + 1) % clips.length;
    updateState();
  }

  function prev() {
    activeIndex = (activeIndex - 1 + clips.length) % clips.length;
    updateState();
  }

  function goTo(index) {
    activeIndex = (index + clips.length) % clips.length;
    updateState();
  }

  function toggleMute() {
    isMuted = !isMuted;
    videos.forEach((v) => {
      v.muted = isMuted;
    });
    if (muteBtn) {
      muteBtn.textContent = isMuted ? "SOUND: OFF" : "SOUND: ON";
      muteBtn.classList.toggle("is-active", !isMuted);
    }
    return isMuted;
  }

  // Swipe support
  stackEl.addEventListener("pointerdown", (e) => {
    isPointerDown = true;
    startX = e.clientX;
  });

  window.addEventListener("pointerup", (e) => {
    if (!isPointerDown) return;
    isPointerDown = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 48) {
      if (dx < 0) next();
      else prev();
    }
  });

  if (prevBtn) prevBtn.addEventListener("click", prev);
  if (nextBtn) nextBtn.addEventListener("click", next);
  if (muteBtn) muteBtn.addEventListener("click", toggleMute);

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
  });

  build();

  return { next, prev, goTo, toggleMute };
}
