(() => {
  const openingButton = document.querySelector(".opening-button");
  if (openingButton) {
    openingButton.addEventListener("click", () => {
      if (window.UniverseMusic) {
        window.UniverseMusic.activateSound();
        window.UniverseMusic.play();
      }
    });
  }

  const replay = document.querySelector(".replay-button");
  replay.addEventListener("click", () => {
    if (window.UniverseNavigation) {
      window.UniverseNavigation.navigateTo("#home");
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    if (link.classList.contains("nav-link")) return;
    link.addEventListener("click", event => {
      event.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });
})();
