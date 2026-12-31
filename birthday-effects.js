(() => {
  const existingOverlay = document.querySelector(".bday-global-effects");
  if (existingOverlay) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const makeRail = (side) => {
    const rail = document.createElement("div");
    rail.className = `bday-global-rail bday-global-rail--${side}`;

    const decorations = [
      ["balloon", "one"],
      ["balloon", "two", "lavender"],
      ["cake"],
      ["gift"],
      ["candle"],
      ["ribbon"],
      ["popper"],
      ["firework"],
      ["paper", "a"],
      ["paper", "b"],
      ["paper", "c"],
      ["paper", "d"],
      ["snow", "a"],
      ["snow", "b"],
      ["snow", "c"],
      ["star"],
      ["heart"],
      ["flower"],
      ["light"]
    ];

    decorations.forEach(([type, variation, color]) => {
      const decoration = document.createElement("span");
      decoration.className = `bday-fx bday-fx-${type}`;
      if (variation) decoration.classList.add(`bday-fx-${type}--${variation}`);
      if (color) decoration.classList.add(`bday-fx-${type}--${color}`);

      if (type === "cake") decoration.textContent = "🎂";
      if (type === "gift") decoration.textContent = "🎁";
      if (type === "popper") decoration.textContent = "🎉";
      if (type === "firework") decoration.textContent = "✦";
      if (type === "star") decoration.textContent = "✧";
      if (type === "heart") decoration.textContent = "♥";
      if (type === "flower") decoration.textContent = "✿";

      rail.appendChild(decoration);
    });

    return rail;
  };

  const makeAmbience = () => {
    const ambience = document.createElement("div");
    ambience.className = "bday-global-ambience";
    ambience.setAttribute("aria-hidden", "true");

    [
      ["bday-ambient-butterfly", "🦋"],
      ["bday-ambient-butterfly bday-ambient-butterfly--two", "🦋"],
      ["bday-ambient-petal bday-ambient-petal--one", "✿"],
      ["bday-ambient-petal bday-ambient-petal--two", "✽"],
      ["bday-ambient-petal bday-ambient-petal--three", "❀"],
      ["bday-ambient-star bday-ambient-star--one", "✦"],
      ["bday-ambient-star bday-ambient-star--two", "✧"],
      ["bday-ambient-star bday-ambient-star--three", "✦"],
      ["bday-shooting-star", ""]
    ].forEach(([className, text]) => {
      const decoration = document.createElement("span");
      decoration.className = className;
      decoration.textContent = text;
      ambience.appendChild(decoration);
    });

    for (let index = 0; index < 12; index += 1) {
      const heart = document.createElement("span");
      heart.className = `bday-finale-heart${index % 2 ? " bday-finale-heart--lavender" : ""}`;
      heart.textContent = index % 3 ? "♡" : "♥";
      heart.style.left = `${(index * 37 + 7) % 96}%`;
      heart.style.animationDelay = `${-(index % 6) * 1.25}s`;
      ambience.appendChild(heart);
    }

    return ambience;
  };

  const overlay = document.createElement("div");
  overlay.className = "bday-global-effects";
  overlay.setAttribute("aria-hidden", "true");
  overlay.append(makeAmbience(), makeRail("left"), makeRail("right"));
  document.body.appendChild(overlay);

  const updateFinaleMode = () => {
    const finalSurprise = document.querySelector("#final-surprise.active");
    const quizResult = document.querySelector("#quiz.active .quiz-result.show, #quiz.active .quiz-result.active");
    overlay.dataset.partyFinale = finalSurprise || quizResult ? "true" : "false";
    overlay.dataset.grandFinale = finalSurprise ? "true" : "false";
  };

  new MutationObserver(updateFinaleMode).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
    subtree: true
  });
  updateFinaleMode();

  document.addEventListener("visibilitychange", () => {
    overlay.classList.toggle("is-page-hidden", document.hidden);
  });

  const pointerSparkles = [];
  const sparkleSymbols = ["✦", "♡", "✧", "♥"];
  const sparkleClasses = ["", "bday-pointer-sparkle--lavender", "", "bday-pointer-sparkle--rose"];
  let lastMouseSparkle = 0;

  function addPointerSparkle(pointer) {
    const now = performance.now();
    if (pointer.pointerType === "mouse") {
      if (now - lastMouseSparkle < 85) return;
      lastMouseSparkle = now;
    }

    if (pointerSparkles.length >= 16) pointerSparkles.shift().remove();

    const index = Math.floor(Math.random() * sparkleSymbols.length);
    const sparkle = document.createElement("span");
    sparkle.className = `bday-pointer-sparkle ${sparkleClasses[index]}`.trim();
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.textContent = sparkleSymbols[index];
    sparkle.style.left = `${pointer.clientX}px`;
    sparkle.style.top = `${pointer.clientY}px`;
    sparkle.style.setProperty("--sparkle-drift-x", `${Math.round((Math.random() - .5) * 22)}px`);
    sparkle.addEventListener("animationend", () => {
      sparkle.remove();
      const sparkleIndex = pointerSparkles.indexOf(sparkle);
      if (sparkleIndex !== -1) pointerSparkles.splice(sparkleIndex, 1);
    }, { once: true });
    document.body.appendChild(sparkle);
    pointerSparkles.push(sparkle);
  }

  if (!reducedMotion) {
    document.addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse" && !document.hidden) addPointerSparkle(event);
    }, { passive: true });
    document.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch" || document.hidden) return;
      [-7, 0, 7].forEach((offset, index) => {
        addPointerSparkle({
          pointerType: "touch",
          clientX: event.clientX + offset,
          clientY: event.clientY + (index % 2 ? -5 : 5)
        });
      });
    }, { passive: true });
  }
})();
