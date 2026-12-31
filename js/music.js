window.UniverseMusic = (() => {
  const audio = document.querySelector("#background-audio");
  const player = document.querySelector(".music-player");
  const toggle = document.querySelector(".music-toggle");
  const volume = document.querySelector(".volume-control");

  // EDITABLE SOUNDTRACK: replace this file to change the song.
  audio.src = "assets/audio/about-you.mp3";
  const hasStoredActivation = localStorage.getItem("ourUniverseMusicActivated") === "true";
  let hasUserActivatedSound = hasStoredActivation;
  audio.volume = hasStoredActivation ? Number(volume.value) : 0;
  audio.muted = !hasStoredActivation;

  function fadeIn(duration = 1800) {
    if (!hasUserActivatedSound) return;
    const target = Number(volume.value);
    const started = performance.now();

    function step(now) {
      const progress = Math.min((now - started) / duration, 1);
      audio.volume = target * progress;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  function activateSound() {
    if (hasUserActivatedSound) return;
    hasUserActivatedSound = true;
    localStorage.setItem("ourUniverseMusicActivated", "true");
    audio.muted = false;
    fadeIn();
  }

  async function play() {
    if (!audio.src || !audio.getAttribute("src")) return;
    try {
      await audio.play();
      if (!audio.muted && hasUserActivatedSound) {
        fadeIn(800);
      }
      player.classList.add("playing");
      toggle.setAttribute("aria-label", "Pause music");
    } catch (_) {
      player.classList.remove("playing");
    }
  }

  function pause() {
    audio.pause();
    player.classList.remove("playing");
    toggle.setAttribute("aria-label", "Play music");
  }

  toggle.addEventListener("click", () => {
    if (audio.paused) play();
    else pause();
  });
  volume.addEventListener("input", () => { audio.volume = Number(volume.value); });
  ["pointerdown", "keydown", "touchstart"].forEach(eventName => {
    window.addEventListener(eventName, activateSound, { once: true, passive: true });
  });

  // Muted playback is allowed by browsers and starts as soon as the page opens.
  // The first user interaction unmutes and smoothly fades in the volume.
  play();

  // Keeps the player state intact through navigation.
  window.addEventListener("beforeunload", () => audio.pause());

  return { play, pause, activateSound };
})();
