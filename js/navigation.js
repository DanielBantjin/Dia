window.UniverseNavigation = (() => {
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("[data-section]")];
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  function navigateTo(hash) {
    const target = document.querySelector(hash);
    if (!target) return;
    const transition = document.querySelector(".page-transition");
    transition.classList.remove("cinematic");
    void transition.offsetWidth;
    transition.classList.add("cinematic");
    setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 430);
  }

  links.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      navigateTo(link.getAttribute("href"));
      navLinks.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  toggle.addEventListener("click", () => {
    const open = toggle.classList.toggle("open");
    navLinks.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
    });
  }, { rootMargin: "-42% 0px -42% 0px", threshold: 0 });

  sections.forEach(section => observer.observe(section));

  return { navigateTo };
})();
