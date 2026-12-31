window.UniverseAnimations = (() => {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .16 });

  document.querySelectorAll(".scroll-reveal, .image-reveal").forEach(el => revealObserver.observe(el));

  const parallaxImage = document.querySelector("[data-parallax] img");
  if (parallaxImage && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener("scroll", () => {
      const rect = parallaxImage.parentElement.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < innerHeight) {
        const progress = (innerHeight - rect.top) / (innerHeight + rect.height);
        parallaxImage.style.transform = `translateY(${(progress - .5) * 38}px) scale(1.02)`;
      }
    }, { passive: true });
  }

  document.querySelector(".opening").classList.add("loaded");
})();
