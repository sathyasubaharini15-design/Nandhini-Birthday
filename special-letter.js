(function initializeSpecialLetterModule() {
  const experience = document.getElementById("special-letter-experience");
  const cutButton = document.getElementById("special-letter-cut-button");
  const openButton = document.getElementById("special-letter-open-button");
  const letter = document.getElementById("special-letter-content");

  if (!experience || !cutButton || !openButton || !letter) return;

  let cutTimer = null;
  let controller = null;

  function resetSpecialLetter() {
    if (cutTimer) window.clearTimeout(cutTimer);
    cutTimer = null;
    if (controller) controller.abort();
    controller = null;
    experience.classList.remove("special-letter-ribbon-cut", "special-letter-open", "special-letter-finale", "special-letter-visible");
    cutButton.hidden = false;
    cutButton.disabled = false;
    openButton.hidden = true;
    openButton.disabled = false;
    letter.classList.remove("show");
    letter.setAttribute("aria-hidden", "true");
  }

  function enterSpecialLetter() {
    if (controller) return;
    controller = new AbortController();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    cutButton.addEventListener("click", () => {
      if (experience.classList.contains("special-letter-ribbon-cut")) return;
      experience.classList.add("special-letter-ribbon-cut");
      cutButton.disabled = true;
      cutTimer = window.setTimeout(() => {
        cutButton.hidden = true;
        openButton.hidden = false;
        openButton.classList.add("is-ready");
      }, reducedMotion ? 0 : 1050);
    }, { signal: controller.signal });

    openButton.addEventListener("click", () => {
      if (experience.classList.contains("special-letter-open")) return;
      experience.classList.add("special-letter-open");
      experience.classList.add("special-letter-visible");
      openButton.hidden = true;
      openButton.disabled = true;
      letter.setAttribute("aria-hidden", "false");
    }, { signal: controller.signal });
  }

  document.querySelectorAll(".nav-link[data-section], [data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.section || button.dataset.go;
      if (target === "special-letter") enterSpecialLetter();
      else if (controller) resetSpecialLetter();
    });
  });

  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#special-letter") enterSpecialLetter();
    else if (controller) resetSpecialLetter();
  });

  if (window.location.hash === "#special-letter") enterSpecialLetter();
})();
