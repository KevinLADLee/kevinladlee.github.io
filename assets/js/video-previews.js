// Leave native controls available when autoplay is disabled or unsupported.
(() => {
  const videos = document.querySelectorAll("video[data-preview]");
  if (!videos.length || !("IntersectionObserver" in window)) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const visible = new Set();
  const paused = new WeakSet();

  function update(video) {
    if (!visible.has(video) || document.hidden) {
      video.pause();
    } else if (!reducedMotion.matches && !navigator.connection?.saveData && !paused.has(video)) {
      video.play().catch(() => {
        // The browser may require a user gesture to start playback.
      });
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio } of entries) {
        if (intersectionRatio >= 0.35) visible.add(target);
        else visible.delete(target);
        update(target);
      }
    },
    { threshold: 0.35 }
  );

  videos.forEach((video) => {
    video.addEventListener("pause", () => {
      if (visible.has(video) && !document.hidden && !reducedMotion.matches) paused.add(video);
    });
    video.addEventListener("play", () => paused.delete(video));
    observer.observe(video);
  });
  document.addEventListener("visibilitychange", () => visible.forEach(update));
  reducedMotion.addEventListener("change", () => visible.forEach((video) => (reducedMotion.matches ? video.pause() : update(video))));
})();
