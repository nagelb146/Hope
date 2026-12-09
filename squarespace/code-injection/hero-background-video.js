(() => {
  let activeVideo = null;
  let activeHls = null;

  const init = (scope = document) => {
    const video = scope.querySelector(".hope-hero-video");
    if (video === activeVideo) return;

    if (activeHls) {
      activeHls.destroy();
      activeHls = null;
    }
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.removeAttribute("src");
      activeVideo.load();
    }
    activeVideo = video;

    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const source = video.dataset.hlsSrc;
    if (!source) return;

    const isCurrentVideo = () => activeVideo === video && video.isConnected;
    const playVideo = () => {
      if (isCurrentVideo()) video.play().catch(() => {});
    };
    const nativeHlsAvailable = Boolean(
      video.canPlayType("application/vnd.apple.mpegurl"),
    );
    const startNativeHls = () => {
      if (!isCurrentVideo()) return;
      video.src = source;
      video.addEventListener("loadedmetadata", playVideo, { once: true });
      video.load();
    };

    const attachHls = () => {
      if (!isCurrentVideo()) return;
      const Hls = window.Hls;
      if (!Hls || !Hls.isSupported()) {
        if (nativeHlsAvailable) startNativeHls();
        return;
      }

      const hls = new Hls({
        capLevelToPlayerSize: true,
        maxBufferLength: 8,
        maxMaxBufferLength: 16,
      });
      activeHls = hls;
      hls.loadSource(source);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        hls.currentLevel = 0;
        playVideo();
      });
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) {
          hls.destroy();
          if (activeHls === hls) activeHls = null;
        }
      });
    };

    if (window.Hls) {
      attachHls();
      return;
    }

    const hlsScript = document.createElement("script");
    hlsScript.src = "https://cdn.jsdelivr.net/npm/hls.js@1.7.4/dist/hls.min.js";
    hlsScript.async = true;
    hlsScript.crossOrigin = "anonymous";
    hlsScript.onload = attachHls;
    hlsScript.onerror = () => {
      if (nativeHlsAvailable) startNativeHls();
    };
    document.head.append(hlsScript);
  };

  window.HopeHeroBackgroundVideo = { init };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    queueMicrotask(init);
  }
})();
