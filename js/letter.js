window.UniverseLetter = (() => {
  const envelope = document.querySelector(".envelope");
  const letter = document.querySelector(".personal-letter");
  const close = document.querySelector(".letter-close");

  function openLetter() {
    if (letter.classList.contains("open")) return;
    envelope.classList.add("open");
    envelope.setAttribute("aria-expanded", "true");
    setTimeout(() => {
      letter.classList.add("open");
      close.focus();
    }, 650);
  }

  function closeLetter() {
    letter.classList.remove("open");
    envelope.classList.remove("open");
    envelope.setAttribute("aria-expanded", "false");
    envelope.focus();
  }

  envelope.addEventListener("click", openLetter);
  close.addEventListener("click", closeLetter);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && letter.classList.contains("open")) closeLetter();
  });
})();
