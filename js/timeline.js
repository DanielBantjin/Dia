window.UniverseTimeline = (() => {
  const timeline = document.querySelector(".timeline");
  const progress = document.querySelector(".timeline-progress span");
  const items = [...document.querySelectorAll(".timeline-item")];

  items.forEach(item => {
    item.classList.add("scroll-reveal");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.classList.add("active");
      }
    });
  }, { threshold: .35 });
  items.forEach(item => observer.observe(item));

  function update() {
    const rect = timeline.getBoundingClientRect();
    const total = rect.height - innerHeight * .35;
    const traveled = innerHeight * .55 - rect.top;
    const value = Math.max(0, Math.min(1, traveled / total));
    progress.style.height = `${value * 100}%`;
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
})();
