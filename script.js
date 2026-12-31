let lastKnownSceneId = document.querySelector(".scene.active")?.id || null;

function keepBirthdaySceneVisible() {
  const main = document.querySelector("main");
  if (!main) return;

  const activeScene = main.querySelector(".scene.active");
  if (activeScene) {
    lastKnownSceneId = activeScene.id;
    return;
  }

  const rememberedScene = lastKnownSceneId ? document.getElementById(lastKnownSceneId) : null;
  const fallbackScene = rememberedScene?.classList.contains("scene")
    ? rememberedScene
    : main.querySelector(".scene");
  if (!fallbackScene) return;

  fallbackScene.classList.add("active");
  fallbackScene.setAttribute("aria-hidden", "false");
  lastKnownSceneId = fallbackScene.id;
}

function reportRuntimeIssue(context, error) {
  console.error(context, error);
  keepBirthdaySceneVisible();

  let notice = document.getElementById("runtime-error");
  if (!notice) {
    notice = document.createElement("aside");
    notice.className = "runtime-error";
    notice.id = "runtime-error";
    notice.setAttribute("role", "alert");
    document.body.prepend(notice);
  }
  notice.textContent = "A feature had a problem. The birthday website is still available; check the browser console for details.";
  notice.hidden = false;
}

window.addEventListener("error", (event) => {
  if (event.error || event.message) {
    reportRuntimeIssue("Birthday website JavaScript error:", event.error || event.message);
  }
});
window.addEventListener("unhandledrejection", (event) => {
  reportRuntimeIssue("Birthday website unhandled async error:", event.reason);
});

const quizData = {
  aboutMe: {
    label: "ABOUT ME",
    questions: [
      { question: "What is my favourite ice cream flavour?", options: ["Vanilla ice cream", "Chocolate ice cream.", "Strawberry ice cream", "Mango ice cream"], answer: 1 },
      { question: "What is my favourite animal?", options: ["Dog", "Rabbit", "Cat", "Panda"], answers: [2, 3] },
      { question: "What do I usually do when I feel sad?", options: ["Listen to music alone", "Talk with my fav person and cry.", "Watch a movie", "Go for a walk"], answer: 1 },
      { question: "What kind of movies do I enjoy watching?", options: ["Romance and drama", "Action and adventure", "Thriller, Mystery, Comedy and Horror.", "Animated and fantasy"], answer: 2 },
      { question: "What is one thing that makes me smile instantly?", options: ["Getting a surprise gift", "Spending with my fav person and spending with my fav person.", "Eating my favourite food", "Watching a funny video"], answer: 1 },
      { question: "What do I value most in a friendship?", options: ["Fun and adventure", "Love, Care, Support and Trust.", "Having the same hobbies", "Always agreeing with each other"], answer: 1 },
      { question: "What is my favourite cartoon?", options: ["Doraemon", "Pokémon", "Shinchan and Tom & Jerry.", "Peppa Pig"], answer: 2 },
      { question: "What is my dream destination?", options: ["A quiet hill station", "A tropical beach", "International trip.", "A countryside getaway"], answer: 2 },
      { question: "What do I do when I get angry?", options: ["I take a few deep breaths to calm down.", "I go for a short walk.", "I write down how I feel.", "I talk to a friend about it."], answer: 0 }
    ]
  },
  mixed: {
    label: "FRIENDSHIP MIXED",
    questions: [
      { question: "Namma first time enga meet pannom?", options: ["School", "College", "Tuition class", "At a family function"], answer: 1 },
      { question: "Namma rendu perula yaaru first pesunathu?", options: ["Sathya", "Nandhini", "Both", "A mutual friend"], answer: 2 },
      { question: "Yaaru adhigama childish-ah behave pannuva?", options: ["Nandhini", "Sathya", "Both", "Neither of us"], answer: 1 },
      { question: "Yaaru romba naughty?", options: ["Sathya", "Nandhini", "Both", "Our other friends"], answer: 2 },
      { question: "Namma rendu perum serndhu poganum nu aasai padura place edhu?", options: ["Beach", "Neriya places iruku, just plan only 😅", "A hill station", "A theme park"], answer: 1 },
      { question: "Yaaru adhigama pesuva?", options: ["Nandhini", "Sathya", "Both equally", "Neither of us"], answer: 1 },
      { question: "Yaaru first sorry solluva?", options: ["Sathya", "Nandhini", "Both", "Whoever laughs first"], answer: 2 },
      { question: "Yaaru romba emotional?", options: ["Sathya", "Nandhini", "Both", "Neither of us"], answer: 2 },
      { question: "Namma rendu perum serndhu oru full day free-ah kidaicha enna pannuvom?", options: ["Watch movies all day", "Scrolling reels only 24/7 and outing", "Go shopping", "Stay home and sleep"], answer: 1 },
      { question: "Yaaru secrets-ah safe-ah vechippa?", options: ["Sathya", "Nandhini", "Both", "Our closest friend"], answer: 2 },
      { question: "Yaaru adhigama random topics pesuva?", options: ["Sathya", "Nandhini", "Both", "Neither of us"], answer: 2 },
      { question: "Yaaru adhigama surprises plan pannuva?", options: ["Sathya", "Nandhini", "Both", "Our friends together"], answer: 2 },
      { question: "Yaaru adhigama sirippa?", options: ["Sathya", "Nandhini", "Both", "Whoever tells the joke"], answer: 2 },
      { question: "Yaaru sudden-ah plans poduva?", options: ["Sathya", "Nandhini", "Both", "Our group"], answer: 1 },
      { question: "Namma rendu perum serndhu movie paatha yaaru first thoonguva?", options: ["Nandhini", "Sathya", "Both", "Neither of us"], answer: 1 },
      { question: "Yaaru adhigama photos eduppa?", options: ["Nandhini", "Sathya", "Both", "Our friend"], answer: 1 },
      { question: "Namma rendu perum oru full day phone use pannama irukka challenge panna, yaaru first phone eduppom?", options: ["Sathya", "Nandhini", "Both", "Neither of us"], answer: 2 },
      { question: "Yaarukku innoruthar birthday surprise plan panna romba excitement irukkum?", options: ["Sathya", "Nandhini", "Both", "Our friends"], answer: 2 },
      { question: "Namma rendu perum oru long journey pona, yaaru first destination reach aagura varaikkum thoonga maattom?", options: ["Sathya", "Nandhini", "Both", "Neither of us"], answer: 2 },
      { question: "Namma rendu perukkum matching-ah oru gift vaanganumna adhu enna?", options: ["Bracelets", "Dress or toys", "Matching mugs", "Photo frames"], answer: 1 },
      { question: "Namma rendu perum oru shopping mall-la miss aagitta, first yaaru innoruthara theduvom?", options: ["Sathya", "Nandhini", "Both", "We would call each other"], answer: 2 },
      { question: "Namma rendu perukkum oru matching T-shirt design panna, adhul enna words irukkanum?", options: ["Best Friends Forever", "Partners in Crime 😜", "Birthday Besties", "Forever Together"], answer: 1 },
      { question: "Namma rendu perum oru rainy day spend panna, enna pannuvom?", options: ["Watch a movie indoors", "Eating ice cream and palying", "Go for a long drive", "Make hot chocolate"], answer: 1 },
      { question: "Namma rendu perum oru amusement park pona, first endha ride try pannuvom?", options: ["Ferris wheel", "Adventure", "Carousel", "Bumper cars"], answer: 1 },
      { question: "Namma friendship story-ku oru movie title vaikkalam-na, enna title vaippom?", options: ["Besties Forever", "Avalum and Nanum ❤️", "Two Hearts, One Bond", "Our Happy Days"], answer: 1 }
    ]
  }
};

const scenes = Array.from(document.querySelectorAll(".scene"));
const navButtons = Array.from(document.querySelectorAll(".nav-link"));
const menuToggle = document.getElementById("menu-toggle");
const sectionNav = document.getElementById("section-nav");
const scenePortal = document.getElementById("scene-portal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let toastTimer;
let galleryTimer;
let memoryTransitionTimer;
let memoryAnimationTimer;
let memoryBurstTimer;
let activeGallery = "surprise";
let activePhotoIndex = 0;
let memoryIndex = 0;
let activeCategory = "aboutMe";
let questionIndex = 0;
let score = 0;
let selectedAnswer = null;
let reflectionTimer;
let reflectionSubmitted = false;
let fireworksFrame;
let fireworksRunning = false;
let audioObjectUrl = "";

function startScenePortal() {
  if (reducedMotion || !scenePortal) return;
  scenePortal.classList.remove("is-active");
  void scenePortal.offsetWidth;
  scenePortal.classList.add("is-active");
}

scenePortal?.addEventListener("animationend", (event) => {
  if (event.target === scenePortal) scenePortal.classList.remove("is-active");
});

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function goToScene(id) {
  const nextScene = document.getElementById(id);
  if (!nextScene?.classList.contains("scene")) {
    reportRuntimeIssue("Birthday section navigation failed:", new Error(`Unknown section: ${id}`));
    return;
  }
  document.body.classList.toggle("surprise-opening-active", id === "surprise-opening");
  if (id !== "cake") stopConfetti();

  if (lastKnownSceneId && lastKnownSceneId !== id) startScenePortal();
  nextScene.classList.add("active");
  nextScene.setAttribute("aria-hidden", "false");
  const heading = nextScene.querySelector("h1, h2");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  scenes.forEach((scene) => {
    if (scene !== nextScene) {
      scene.classList.remove("active");
      scene.setAttribute("aria-hidden", "true");
    }
  });
  lastKnownSceneId = id;
  navButtons.forEach((button) => {
    const active = button.dataset.section === id;
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  sectionNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open section menu");
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });

  if (id === "final-surprise") startFireworks();
  else stopFireworks();
  if (id === "memories") {
    window.clearInterval(galleryTimer);
    showMemoryPhoto(0, false);
  } else if (id === "surprise-gallery") {
    startGallerySlideshow("surprise");
  } else {
    window.clearInterval(galleryTimer);
  }
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-go]");
  if (target) goToScene(target.dataset.go);
});

navButtons.forEach((button) => button.addEventListener("click", () => goToScene(button.dataset.section)));
menuToggle.addEventListener("click", () => {
  const open = sectionNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close section menu" : "Open section menu");
});

// Keep section navigation useful when the page is opened at a hash URL.
window.addEventListener("hashchange", () => {
  const id = window.location.hash.slice(1);
  if (document.getElementById(id)?.classList.contains("scene")) goToScene(id);
});

const galleryDefinitions = {
  surprise: { grid: document.getElementById("surprise-grid"), count: document.getElementById("surprise-count") }
};
const rootAssetLayout = window.birthdayRootAssetLayout === true;
const memoryPhotos = Array.from({ length: 21 }, (_, index) => (
  rootAssetLayout ? `${index + 1}.jpeg` : `assets/images/${index + 1}.jpeg`
));
const galleryImages = document.querySelectorAll(".gallery-image");
galleryImages.forEach((image) => {
  image.src = rootAssetLayout ? image.dataset.githubSrc : image.dataset.localSrc;
});
const quizSourcePath = document.getElementById("quiz-source-path");
if (quizSourcePath) quizSourcePath.textContent = rootAssetLayout ? "script.js" : "js/script.js";
const memoryFrame = document.getElementById("memory-frame");
const memoryPhoto = document.getElementById("memory-photo");
const memoryCount = document.getElementById("memories-count");
const memoriesScene = document.getElementById("memories");
const lightbox = document.getElementById("lightbox");
const lightboxPhoto = document.getElementById("lightbox-photo");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxPosition = document.getElementById("lightbox-position");
let lightboxReturnFocus = null;

function showMemoryPhoto(index, animate = true) {
  memoryIndex = (index + memoryPhotos.length) % memoryPhotos.length;
  const file = memoryPhotos[memoryIndex];
  memoryCount.textContent = `${memoryIndex + 1} / ${memoryPhotos.length}`;

  window.clearTimeout(memoryTransitionTimer);
  window.clearTimeout(memoryAnimationTimer);
  window.clearTimeout(memoryBurstTimer);
  memoryFrame.classList.remove("is-entering");
  if (!animate) {
    memoryFrame.classList.remove("is-changing");
    memoriesScene.classList.remove("celebrating");
    memoryPhoto.src = file;
    memoryPhoto.alt = `Birthday memory ${memoryIndex + 1} of ${memoryPhotos.length}`;
    return;
  }

  memoriesScene.classList.remove("celebrating");
  void memoriesScene.offsetWidth;
  memoriesScene.classList.add("celebrating");
  memoryBurstTimer = window.setTimeout(() => memoriesScene.classList.remove("celebrating"), 1100);
  memoryFrame.classList.add("is-changing");
  memoryTransitionTimer = window.setTimeout(() => {
    memoryPhoto.src = file;
    memoryPhoto.alt = `Birthday memory ${memoryIndex + 1} of ${memoryPhotos.length}`;
    memoryFrame.classList.remove("is-changing");
    memoryFrame.classList.add("is-entering");
    memoryAnimationTimer = window.setTimeout(() => memoryFrame.classList.remove("is-entering"), 700);
  }, 200);
}

document.querySelectorAll("[data-memory-step]").forEach((button) => {
  button.addEventListener("click", () => showMemoryPhoto(memoryIndex + Number(button.dataset.memoryStep)));
});
showMemoryPhoto(0, false);

function getGalleryCards(name) {
  return Array.from(galleryDefinitions[name].grid.querySelectorAll(".photo-card"));
}

function selectGalleryPhoto(name, index) {
  const cards = getGalleryCards(name);
  if (!cards.length) return;
  activeGallery = name;
  activePhotoIndex = (index + cards.length) % cards.length;
  cards.forEach((card, cardIndex) => card.classList.toggle("selected", cardIndex === activePhotoIndex));
  galleryDefinitions[name].count.textContent = `${String(activePhotoIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
}

function showPhotoPreview() {
  const cards = getGalleryCards(activeGallery);
  const card = cards[activePhotoIndex];
  if (!card) return;
  lightboxReturnFocus = card;
  const image = card.querySelector("img");
  lightboxPhoto.replaceChildren();
  if (image) {
    const previewImage = new Image();
    previewImage.src = image.currentSrc || image.src;
    previewImage.alt = image.alt || "Birthday memory";
    lightboxPhoto.append(previewImage);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.innerHTML = '<span>♡</span><small>ADD YOUR PHOTO<br>TO THIS FRAME</small>';
    lightboxPhoto.append(placeholder);
  }
  lightboxCaption.textContent = card.querySelector(".photo-caption")?.textContent || "";
  lightboxPosition.textContent = `${activePhotoIndex + 1} of ${cards.length}`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.getElementById("lightbox-close").focus();
}

function moveGallery(amount, openPreview) {
  selectGalleryPhoto(activeGallery, activePhotoIndex + amount);
  if (openPreview) showPhotoPreview();
}

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    selectGalleryPhoto(card.dataset.gallery, Number(card.dataset.index));
    showPhotoPreview();
  });
});
document.querySelectorAll("[data-gallery-step]").forEach((button) => {
  button.addEventListener("click", () => {
    activeGallery = button.dataset.galleryName;
    moveGallery(Number(button.dataset.galleryStep), false);
  });
});
document.getElementById("lightbox-prev").addEventListener("click", () => moveGallery(-1, true));
document.getElementById("lightbox-next").addEventListener("click", () => moveGallery(1, true));
document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveGallery(-1, true);
  if (event.key === "ArrowRight") moveGallery(1, true);
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  if (lightboxReturnFocus?.isConnected) {
    lightboxReturnFocus.focus({ preventScroll: true });
  }
}

function startGallerySlideshow(name) {
  activeGallery = name;
  const cards = getGalleryCards(name);
  if (!cards.length) return;
  selectGalleryPhoto(name, 0);
  window.clearInterval(galleryTimer);
  if (!reducedMotion) {
    galleryTimer = window.setInterval(() => {
      if (!lightbox.classList.contains("open")) moveGallery(1, false);
    }, 4200);
  }
}

document.getElementById("gift-box").addEventListener("click", (event) => {
  const gift = event.currentTarget;
  const opened = gift.classList.toggle("open");
  document.getElementById("gift-reveal").classList.toggle("show", opened);
  document.getElementById("gift-tap").textContent = opened ? "YOUR SURPRISE IS HERE" : "TAP TO OPEN";
  gift.setAttribute("aria-label", opened ? "Close the birthday gift" : "Open the birthday gift");
  if (opened) launchConfetti(65);
});

function wireEnvelope(buttonId, contentId) {
  const envelope = document.getElementById(buttonId);
  const content = document.getElementById(contentId);
  envelope.addEventListener("click", () => {
    const opened = envelope.classList.toggle("open");
    content.classList.toggle("show", opened);
    envelope.setAttribute("aria-label", opened ? "Close the letter envelope" : "Open the letter envelope");
    if (opened) launchConfetti(18);
  });
}

function wireSecretLetter() {
  const experience = document.getElementById("secret-letter-experience");
  const envelope = document.getElementById("secret-envelope");
  const cutButton = document.getElementById("cut-secret-ribbon");
  const openButton = document.getElementById("open-secret-letter");
  const letter = document.getElementById("secret-letter-content");

  cutButton.addEventListener("click", () => {
    if (experience.classList.contains("ribbon-cut")) return;
    experience.classList.add("ribbon-cut");
    cutButton.disabled = true;
    cutButton.setAttribute("aria-label", "Ribbon cut");
    window.setTimeout(() => {
      cutButton.hidden = true;
      openButton.hidden = false;
      openButton.classList.add("is-ready");
      openButton.focus();
    }, reducedMotion ? 0 : 1050);
  });

  openButton.addEventListener("click", () => {
    if (experience.classList.contains("opening")) return;
    experience.classList.add("opening");
    openButton.hidden = true;
    launchConfetti(28);
    window.setTimeout(() => {
      letter.classList.add("show");
      letter.setAttribute("aria-hidden", "false");
      letter.focus({ preventScroll: true });
      letter.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "center" });
    }, reducedMotion ? 0 : 520);
  });

  envelope.setAttribute("aria-label", "A champagne-gold ribbon tied around a birthday envelope");
}

wireSecretLetter();

const categoryButtons = Array.from(document.querySelectorAll(".category-button"));
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    runQuizSafely("switching quiz category", () => {
      if (!quizData[button.dataset.category]) throw new Error(`Unknown quiz category: ${button.dataset.category}`);
      activeCategory = button.dataset.category;
      categoryButtons.forEach((item) => item.classList.toggle("active", item === button));
      resetQuiz();
    });
  });
});

function hasQuestionContent(question) {
  const correctAnswers = Array.isArray(question?.answers) ? question.answers : [question?.answer];
  return Boolean(
    question &&
    typeof question.question === "string" &&
    question.question.trim() &&
    Array.isArray(question.options) &&
    question.options.length >= 2 &&
    question.options.every((option) => typeof option === "string" && option.trim()) &&
    correctAnswers.length > 0 &&
    correctAnswers.every((answer) => Number.isInteger(answer) && answer >= 0 && answer < question.options.length)
  );
}

function getCorrectAnswerIndices(question) {
  return Array.isArray(question.answers) ? question.answers : [question.answer];
}

function getReadyQuestions() {
  const category = quizData[activeCategory];
  if (!category || !Array.isArray(category.questions)) {
    throw new Error(`Quiz category is unavailable: ${activeCategory}`);
  }
  if (!category.questions.every(hasQuestionContent)) {
    throw new Error(`Quiz category contains an invalid question: ${activeCategory}`);
  }
  return category.questions;
}

function runQuizSafely(context, action) {
  try {
    action();
  } catch (error) {
    showQuizError(error, context);
  }
}

function showQuizError(error, context) {
  window.clearTimeout(reflectionTimer);
  reportRuntimeIssue(`Quiz ${context} failed:`, error);

  let errorPanel = document.getElementById("quiz-error");
  const quizCard = document.getElementById("quiz-card");
  if (!errorPanel && quizCard) {
    errorPanel = document.createElement("div");
    errorPanel.className = "quiz-error";
    errorPanel.id = "quiz-error";
    errorPanel.setAttribute("role", "alert");
    const message = document.createElement("span");
    message.id = "quiz-error-message";
    const retry = document.createElement("button");
    retry.className = "button button-soft";
    retry.id = "quiz-error-retry";
    retry.type = "button";
    retry.textContent = "Retry question";
    errorPanel.append(message, retry);
    quizCard.prepend(errorPanel);
  }
  if (!errorPanel) return;

  let errorMessage = document.getElementById("quiz-error-message");
  if (!errorMessage) {
    errorMessage = document.createElement("span");
    errorMessage.id = "quiz-error-message";
    errorPanel.prepend(errorMessage);
  }
  let retryButton = document.getElementById("quiz-error-retry");
  if (!retryButton) {
    retryButton = document.createElement("button");
    retryButton.className = "button button-soft";
    retryButton.id = "quiz-error-retry";
    retryButton.type = "button";
    retryButton.textContent = "Retry question";
    errorPanel.append(retryButton);
  }
  const nextButton = document.getElementById("quiz-next");
  const options = document.getElementById("quiz-options");

  errorMessage.textContent = "This question had trouble loading. Your score is safe—retry this question to continue.";
  errorPanel.hidden = false;
  if (nextButton) nextButton.disabled = true;
  if (options) options.querySelectorAll(".quiz-option").forEach((option) => { option.disabled = true; });
  if (!retryButton.dataset.recoveryListener) {
    retryButton.dataset.recoveryListener = "true";
    retryButton.addEventListener("click", () => runQuizSafely("retrying the current question", retryQuizQuestion));
  }
}

function getQuizElements() {
  const elements = {
    card: document.getElementById("quiz-card"),
    categoryLabel: document.getElementById("quiz-category-label"),
    progressLabel: document.getElementById("quiz-progress-label"),
    progress: document.getElementById("quiz-progress"),
    number: document.getElementById("quiz-number"),
    question: document.getElementById("quiz-question"),
    options: document.getElementById("quiz-options"),
    feedback: document.getElementById("quiz-feedback"),
    feedbackMessage: document.getElementById("quiz-feedback-message"),
    reflection: document.getElementById("quiz-reflection"),
    reflectionAnswer: document.getElementById("quiz-reflection-answer"),
    reflectionFeedback: document.getElementById("quiz-reflection-feedback"),
    emptyMessage: document.getElementById("quiz-empty"),
    content: document.getElementById("quiz-content"),
    result: document.getElementById("quiz-result"),
    resultTitle: document.getElementById("quiz-result-title"),
    resultCopy: document.getElementById("quiz-result-copy"),
    next: document.getElementById("quiz-next"),
    error: document.getElementById("quiz-error"),
    errorMessage: document.getElementById("quiz-error-message"),
    errorRetry: document.getElementById("quiz-error-retry")
  };
  const missingElements = Object.entries(elements).filter(([, element]) => !element).map(([name]) => name);
  if (missingElements.length) {
    throw new Error(`Quiz is missing required page elements: ${missingElements.join(", ")}`);
  }
  return elements;
}

function resetQuiz() {
  window.clearTimeout(reflectionTimer);
  const elements = getQuizElements();
  questionIndex = 0;
  score = 0;
  selectedAnswer = null;
  reflectionSubmitted = false;
  elements.reflectionAnswer.value = "";
  renderQuestion();
}

function retryQuizQuestion() {
  window.clearTimeout(reflectionTimer);
  selectedAnswer = null;
  reflectionSubmitted = false;
  const elements = getQuizElements();
  elements.reflectionFeedback.hidden = true;
  renderQuestion();
}

function renderQuestion() {
  try {
    renderQuizQuestion();
  } catch (error) {
    showQuizError(error, "rendering the question");
  }
}

function renderQuizQuestion() {
  const elements = getQuizElements();
  const category = quizData[activeCategory];
  if (!category) throw new Error(`Quiz category is unavailable: ${activeCategory}`);
  const questions = getReadyQuestions();
  const isAboutMe = activeCategory === "aboutMe";
  const total = isAboutMe ? 10 : category.questions.length;
  const finalQuestionIndex = questions.length + (isAboutMe ? 1 : 0);
  if (!Number.isInteger(questionIndex) || questionIndex < 0 || questionIndex > finalQuestionIndex) {
    throw new RangeError(`Quiz question index is invalid: ${questionIndex}`);
  }

  const progressLabel = isAboutMe
    ? `${Math.min(questionIndex + 1, 10)} / 10 • Score ${score} / 9`
    : `${Math.min(questionIndex + 1, total)} / ${total}`;
  const progressWidth = `${isAboutMe
    ? Math.min((questionIndex / total) * 100, 90)
    : total ? (Math.min(questionIndex + 1, total) / total) * 100 : 0}%`;
  const isReflection = isAboutMe && questions.length > 0 && questionIndex === questions.length;
  const isResult = questions.length > 0 && questionIndex === finalQuestionIndex;
  const question = questionIndex < questions.length ? questions[questionIndex] : null;
  const optionButtons = document.createDocumentFragment();

  if (question && !hasQuestionContent(question)) throw new Error(`Quiz question ${questionIndex + 1} is invalid.`);
  if (question) {
    const optionOrder = question.options.map((_, optionIndex) => optionIndex);
    if (activeCategory === "mixed") {
      for (let index = optionOrder.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [optionOrder[index], optionOrder[swapIndex]] = [optionOrder[swapIndex], optionOrder[index]];
      }
    }

    optionOrder.forEach((sourceOptionIndex, displayIndex) => {
      const option = question.options[sourceOptionIndex];
      const answerButton = document.createElement("button");
      answerButton.type = "button";
      answerButton.className = "quiz-option";
      answerButton.dataset.answerIndex = String(sourceOptionIndex);
      answerButton.setAttribute("aria-label", `Option ${String.fromCharCode(65 + displayIndex)}: ${option}`);
      answerButton.textContent = option;
      answerButton.addEventListener("click", () => runQuizSafely("recording the answer", () => {
        if (selectedAnswer !== null) return;
        selectedAnswer = sourceOptionIndex;
        const correctAnswerIndices = getCorrectAnswerIndices(question);
        const correct = correctAnswerIndices.includes(sourceOptionIndex);
        elements.options.querySelectorAll(".quiz-option").forEach((item) => {
          item.disabled = true;
          if (correctAnswerIndices.includes(Number(item.dataset.answerIndex))) item.classList.add("correct");
        });
        answerButton.classList.add("selected");
        elements.card.classList.remove("answer-correct", "answer-wrong");
        elements.card.classList.add(correct ? "answer-correct" : "answer-wrong");
        elements.feedback.hidden = false;
        elements.feedback.className = `quiz-feedback ${correct ? "is-correct" : "is-wrong"}`;
        elements.feedbackMessage.textContent = activeCategory === "mixed"
          ? correct
            ? "Yay! Correct Answer! ❤️"
            : `Oops! Wrong Answer! Try to remember our memories! 🥺 Correct answer: ${correctAnswerIndices.map((index) => question.options[index]).join(" or ")}`
          : correct
            ? "That’s right! You know me so well! 💖"
            : `Aww, not quite! The correct answer${correctAnswerIndices.length > 1 ? "s are" : " is"}: ${correctAnswerIndices.map((index) => question.options[index]).join(" or ")}`;
        if (correct) launchConfetti(activeCategory === "mixed" ? 6 : 18);
        elements.next.disabled = false;
      }));
      optionButtons.append(answerButton);
    });
  }

  elements.categoryLabel.textContent = category.label;
  elements.card.dataset.category = activeCategory;
  elements.progressLabel.textContent = progressLabel;
  elements.progress.style.width = progressWidth;
  elements.options.replaceChildren(optionButtons);
  elements.feedback.hidden = true;
  elements.feedback.className = "quiz-feedback";
  elements.feedbackMessage.textContent = "";
  elements.reflection.hidden = !isReflection;
  elements.reflectionFeedback.hidden = true;
  elements.emptyMessage.hidden = Boolean(questions.length);
  elements.card.classList.remove("answer-correct", "answer-wrong", "reflection-sent");
  elements.content.hidden = false;
  elements.next.hidden = false;
  elements.result.classList.remove("show");

  if (isReflection) {
    elements.question.textContent = "What is the one thing you want to tell your bestie but haven't told her yet?";
    elements.number.textContent = "QUESTION 10 OF 10";
    elements.next.disabled = !elements.reflectionAnswer.value.trim();
    elements.next.textContent = "Send my answer 💌";
  } else if (isResult) {
    showQuizResult(questions.length, isAboutMe ? 9 : total);
  } else if (!questions.length) {
    elements.question.textContent = "Your questions will appear here";
    elements.number.textContent = `QUESTION 01 OF ${String(total).padStart(2, "0")}`;
    elements.next.disabled = true;
    elements.next.textContent = "Add your questions first";
  } else {
    elements.question.textContent = question.question;
    elements.number.textContent = `QUESTION ${String(questionIndex + 1).padStart(2, "0")} OF ${String(total).padStart(2, "0")}`;
    elements.next.disabled = true;
    elements.next.textContent = "Next question →";
  }
  elements.error.hidden = true;
}

function advanceQuizQuestion() {
  const questions = getReadyQuestions();
  if (
    selectedAnswer === null ||
    !Number.isInteger(questionIndex) ||
    questionIndex < 0 ||
    questionIndex >= questions.length
  ) {
    throw new Error("Quiz cannot advance from the current answer or question state.");
  }

  if (getCorrectAnswerIndices(questions[questionIndex]).includes(selectedAnswer)) score += 1;
  questionIndex += 1;
  selectedAnswer = null;
  renderQuestion();
}

function showQuizResult(readyCount, expectedCount) {
  window.clearTimeout(reflectionTimer);
  const elements = getQuizElements();
  elements.progress.style.width = "100%";
  elements.progressLabel.textContent = activeCategory === "aboutMe"
    ? "Reflection complete • 9 scored questions"
    : `${readyCount} / ${expectedCount} questions played`;
  elements.resultTitle.textContent = activeCategory === "mixed" ? "Your Final Score" : "Beautifully done!";
  elements.resultCopy.textContent = activeCategory === "mixed"
    ? `${score} / 25\n${score} correct • ${25 - score} wrong\n\n25 Questions, Countless Memories! ❤️\nOur Friendship Is Always Special! ♾️\nHappy Birthday, Nandhini! 🎂💕`
    : activeCategory === "aboutMe"
    ? `You scored ${score} out of 9. Your Question 10 message was just for your bestie!`
    : `You scored ${score} out of ${readyCount}. Every answer is a little reminder of your friendship.`;
  elements.content.hidden = true;
  elements.next.hidden = true;
  elements.next.disabled = true;
  elements.result.classList.add("show");
  launchConfetti(activeCategory === "mixed" ? 18 : 45);
}

document.getElementById("quiz-next").addEventListener("click", () => runQuizSafely("navigating the quiz", () => {
  const elements = getQuizElements();
  if (elements.result.classList.contains("show") || elements.next.hidden) return;
  const questions = getReadyQuestions();
  if (activeCategory === "aboutMe" && questionIndex === questions.length) {
    const answerInput = document.getElementById("quiz-reflection-answer");
    if (!answerInput.value.trim() || reflectionSubmitted) return;
    reflectionSubmitted = true;
    document.getElementById("quiz-card").classList.add("reflection-sent");
    document.getElementById("quiz-reflection-feedback").hidden = false;
    document.getElementById("quiz-next").disabled = true;
    document.getElementById("quiz-next").textContent = "Thank you 💗";
    window.clearTimeout(reflectionTimer);
    reflectionTimer = window.setTimeout(() => runQuizSafely("completing the reflection", () => {
      if (activeCategory !== "aboutMe" || !reflectionSubmitted || questionIndex !== questions.length) return;
      questionIndex += 1;
      renderQuestion();
    }), reducedMotion ? 0 : 1100);
    return;
  }
  const nextButton = document.getElementById("quiz-next");
  if (activeCategory !== "aboutMe" && nextButton.disabled) return;
  advanceQuizQuestion();
}));
document.getElementById("quiz-retry").addEventListener("click", () => runQuizSafely("restarting the quiz", resetQuiz));
document.getElementById("quiz-reflection-answer").addEventListener("input", (event) => {
  runQuizSafely("updating the reflection", () => {
    document.getElementById("quiz-next").disabled = !event.currentTarget.value.trim();
  });
});
renderQuestion();

const audio = document.getElementById("birthday-audio");
const musicCard = document.querySelector(".music-card");
const musicScene = document.querySelector(".music-scene");
const vinyl = document.getElementById("vinyl");
const musicStatus = document.getElementById("music-status");
const musicTrackNumber = document.getElementById("music-track-number");
const musicSparkleTransition = document.getElementById("music-sparkle-transition");
const playButton = document.getElementById("music-play");
const pauseButton = document.getElementById("music-pause");
const audioUpload = document.getElementById("audio-upload");
const musicPlaylist = [
  { fileName: "birthday audio 1.mp4", src: `${rootAssetLayout ? "" : "assets/Audio/"}birthday%20audio%201.mp4` },
  { fileName: "audio 2.mp4", src: `${rootAssetLayout ? "" : "assets/Audio/"}audio%202.mp4` },
  { fileName: "audio 3.mp4", src: `${rootAssetLayout ? "" : "assets/Audio/"}audio%203.mp4` }
];
const bundledAudioMimeType = 'audio/mp4; codecs="mp4a.40.2"';
let playlistIndex = 0;
audio.src = musicPlaylist[playlistIndex].src;
let customAudioSelected = false;
let musicPlaybackRequest = 0;
let hasStartedCurrentAudio = false;

function getMusicTrackName() {
  return audio.dataset.fileName || musicPlaylist[playlistIndex].fileName;
}

function updateMusicTrackNumber() {
  musicTrackNumber.textContent = customAudioSelected
    ? "Custom audio"
    : `Song ${playlistIndex + 1} / ${musicPlaylist.length}`;
}

function updateMusicControls(playing) {
  musicCard.classList.toggle("playing", playing);
  musicScene.classList.toggle("is-playing", playing);
  vinyl.classList.toggle("playing", playing);
  playButton.disabled = playing;
  pauseButton.disabled = !playing;
}

function triggerMusicSparkleTransition() {
  musicSparkleTransition.classList.remove("is-active");
  void musicSparkleTransition.offsetWidth;
  musicSparkleTransition.classList.add("is-active");
}

musicSparkleTransition.addEventListener("animationend", (event) => {
  if (event.target === musicSparkleTransition.lastElementChild) {
    musicSparkleTransition.classList.remove("is-active");
  }
});

function showMusicPlaybackError(error) {
  console.error("Birthday audio playback failed:", error);
  updateMusicControls(false);
  musicStatus.textContent = audio.error?.code === 4 || error.name === "NotSupportedError"
    ? `${getMusicTrackName()} could not be played. It may be missing or use a format this browser does not support. Check the file or choose another.`
    : `${getMusicTrackName()} could not be loaded. Check the file or choose another.`;
  showToast("Could not play that audio file. Check its format or choose another.");
}

async function playCurrentMusic(isNewTrack = false) {
  const request = ++musicPlaybackRequest;
  try {
    await audio.play();
    if (request !== musicPlaybackRequest) return;
    updateMusicControls(true);
    musicStatus.textContent = `Now playing: ${getMusicTrackName()}`;
    if (isNewTrack) {
      hasStartedCurrentAudio = true;
      triggerMusicSparkleTransition();
    }
  } catch (error) {
    if (request === musicPlaybackRequest && !audio.error) showMusicPlaybackError(error);
  }
}

function startPlaylistTrack(index) {
  if (!Number.isInteger(index) || index < 0 || index >= musicPlaylist.length) {
    showMusicPlaybackError(new RangeError(`Invalid music playlist index: ${index}`));
    return;
  }

  const track = musicPlaylist[index];
  musicPlaybackRequest += 1;
  audio.pause();
  playlistIndex = index;
  customAudioSelected = false;
  hasStartedCurrentAudio = false;
  updateMusicTrackNumber();
  audio.dataset.fileName = track.fileName;
  audio.dataset.mimeType = bundledAudioMimeType;
  audio.src = track.src;
  audio.load();
  playButton.disabled = true;
  pauseButton.disabled = true;
  updateMusicControls(false);
  musicStatus.textContent = `Loading: ${track.fileName}`;
  void playCurrentMusic(true);
}

updateMusicTrackNumber();

audioUpload.addEventListener("change", () => {
  const file = audioUpload.files[0];
  if (!file) return;
  const mimeType = file.type.startsWith("audio/")
    ? file.type
    : /\.(mp4|m4a)$/i.test(file.name)
      ? bundledAudioMimeType
      : file.type;
  if (!mimeType) {
    musicStatus.textContent = `${file.name} is not a supported audio file. Choose an audio or MP4 file.`;
    showToast("Please choose a supported audio file.");
    return;
  }
  musicPlaybackRequest += 1;
  audio.pause();
  updateMusicControls(false);
  customAudioSelected = true;
  hasStartedCurrentAudio = false;
  updateMusicTrackNumber();
  if (audioObjectUrl) URL.revokeObjectURL(audioObjectUrl);
  audioObjectUrl = URL.createObjectURL(file);
  audio.src = audioObjectUrl;
  audio.dataset.fileName = file.name;
  audio.dataset.mimeType = mimeType;
  audio.load();
  musicStatus.textContent = audio.canPlayType(mimeType)
    ? `Ready to play: ${file.name}`
    : `Selected: ${file.name}. Browser support is uncertain; press Play to test.`;
});

playButton.addEventListener("click", () => {
  if (!audio.src) {
    showToast("Choose your Happy Birthday audio file first.");
    audioUpload.click();
    return;
  }
  void playCurrentMusic(!hasStartedCurrentAudio);
});
pauseButton.addEventListener("click", () => {
  musicPlaybackRequest += 1;
  audio.pause();
  updateMusicControls(false);
  musicStatus.textContent = `Paused: ${getMusicTrackName()}`;
});
audio.addEventListener("ended", () => {
  if (customAudioSelected) {
    startPlaylistTrack(playlistIndex);
    return;
  }
  startPlaylistTrack((playlistIndex + 1) % musicPlaylist.length);
});
audio.addEventListener("error", () => {
  if (audio.src) showMusicPlaybackError(audio.error || new Error("The audio source could not be loaded."));
});
window.addEventListener("pagehide", () => {
  if (audioObjectUrl) URL.revokeObjectURL(audioObjectUrl);
});

const cakeStage = document.getElementById("cake-party-stage");
const cakeScene = document.getElementById("cake");
const cakeMessage = document.getElementById("cake-message");
const cakeWishButton = document.getElementById("cake-wish-button");
const cakeCutButton = document.getElementById("cake-cut-button");
const cakeCelebrateButton = document.getElementById("cake-celebrate-button");
const cakeBirthdayReveal = document.getElementById("cake-birthday-reveal");
const cakeNameReveal = document.getElementById("cake-name-reveal");
let cakePhase = "ready";
let cakeControlController;
const cakeSequenceTimers = new Set();
let cakeConfettiInterval = null;

function revealCakeBirthdayName() {
  const message = "HAPPY BIRTHDAY NANDHINI! 🎂❤️";
  const fragment = document.createDocumentFragment();
  Array.from(message).forEach((letter, index) => {
    const character = document.createElement("span");
    character.textContent = letter === " " ? "\u00a0" : letter;
    character.style.setProperty("--letter-index", String(index));
    character.setAttribute("aria-hidden", "true");
    fragment.append(character);
  });
  cakeNameReveal.replaceChildren(fragment);
}

function scheduleCakeStep(action, delay) {
  const controller = cakeControlController;
  const timer = window.setTimeout(() => {
    cakeSequenceTimers.delete(timer);
    if (cakeControlController !== controller) return;
    action();
  }, delay);
  cakeSequenceTimers.add(timer);
}

function resetCakeModule() {
  cakeSequenceTimers.forEach((timer) => window.clearTimeout(timer));
  cakeSequenceTimers.clear();
  if (cakeConfettiInterval) {
    window.clearInterval(cakeConfettiInterval);
    cakeConfettiInterval = null;
  }
  stopConfetti();
  cakePhase = "ready";
  cakeStage.dataset.phase = cakePhase;
  cakeStage.classList.remove("is-wishing", "is-cutting", "is-cut", "is-crackers", "is-snowing", "is-serving", "is-served", "is-hugging", "is-celebrating");
  cakeWishButton.hidden = false;
  cakeWishButton.disabled = false;
  cakeCutButton.hidden = true;
  cakeCutButton.disabled = false;
  cakeCelebrateButton.hidden = true;
  cakeCelebrateButton.disabled = false;
  cakeCelebrateButton.textContent = "Celebrate with us! 🎉";
  cakeBirthdayReveal.hidden = true;
  cakeNameReveal.replaceChildren();
  cakeMessage.textContent = "Our panda friends have a birthday surprise for you, Nandhini!";
}

function leaveCakeModule() {
  if (!cakeControlController) return;
  cakeControlController.abort();
  cakeControlController = null;
  stopConfetti();
  resetCakeModule();
}

function enterCakeModule() {
  if (cakeControlController) return;
  cakeControlController = new AbortController();
  const { signal } = cakeControlController;
  launchConfetti(90);
  if (!cakeConfettiInterval) {
    cakeConfettiInterval = window.setInterval(() => {
      if (cakeControlController && document.querySelector(".scene.active")?.id === "cake") {
        launchConfetti(24);
      }
    }, reducedMotion ? 1200 : 620);
  }

  cakeWishButton.addEventListener("click", () => {
    if (cakePhase !== "ready") return;
    cakePhase = "wishing";
    cakeStage.dataset.phase = cakePhase;
    cakeStage.classList.add("is-wishing");
    cakeWishButton.disabled = true;
    cakeMessage.textContent = "Close your eyes and make your biggest wish, Nandhini! ✨";
    scheduleCakeStep(() => {
      cakePhase = "wished";
      cakeStage.dataset.phase = cakePhase;
      cakeStage.classList.remove("is-wishing");
      cakeMessage.textContent = "Your panda is gently blowing out both candles... 🕯️";
      scheduleCakeStep(() => {
        cakeWishButton.hidden = true;
        cakeCutButton.hidden = false;
        cakeMessage.textContent = "Your candles are out! The pandas are ready to cut your cake. 🕯️";
        cakeCutButton.focus({ preventScroll: true });
      }, reducedMotion ? 0 : 600);
    }, reducedMotion ? 0 : 650);
  }, { signal });

  cakeCutButton.addEventListener("click", () => {
    if (cakePhase !== "wished") return;
    cakePhase = "cutting";
    cakeStage.dataset.phase = cakePhase;
    cakeCutButton.disabled = true;
    cakeStage.classList.add("is-cutting");
    cakeMessage.textContent = "Panda is carefully cutting a slice just for you! 🎂";
    scheduleCakeStep(() => {
      cakeStage.classList.remove("is-cutting");
      cakeStage.classList.add("is-cut", "is-crackers");
      cakePhase = "crackers";
      cakeStage.dataset.phase = cakePhase;
      cakeMessage.textContent = "Both birthday cannons are bursting with colorful wishes! 🎉";
      scheduleCakeStep(() => {
        cakeStage.classList.remove("is-crackers");
        cakeStage.classList.add("is-snowing");
        cakePhase = "snowing";
        cakeStage.dataset.phase = cakePhase;
        cakeMessage.textContent = "A soft shower of birthday snow sparkles around your cake! ❄️";
        scheduleCakeStep(() => {
          cakeStage.classList.remove("is-snowing");
          cakeStage.classList.add("is-serving");
          cakePhase = "serving";
          cakeStage.dataset.phase = cakePhase;
          cakeMessage.textContent = "Panda is placing your slice on its own plate... 🍰";
          scheduleCakeStep(() => {
            cakeStage.classList.add("is-served");
            cakePhase = "served";
            cakeStage.dataset.phase = cakePhase;
            cakeCutButton.hidden = true;
            cakeCelebrateButton.hidden = false;
            cakeMessage.textContent = "A happy Panda offers the slice to you, Nandhini! 💕";
            cakeCelebrateButton.focus({ preventScroll: true });
          }, reducedMotion ? 0 : 780);
        }, reducedMotion ? 0 : 2400);
      }, reducedMotion ? 0 : 3200);
    }, reducedMotion ? 0 : 880);
  }, { signal });

  cakeCelebrateButton.addEventListener("click", () => {
    if (cakePhase !== "served") return;
    cakePhase = "hugging";
    cakeStage.dataset.phase = cakePhase;
    cakeStage.classList.add("is-hugging");
    cakeCelebrateButton.disabled = true;
    cakeMessage.textContent = "The pandas are moving in for a warm birthday hug! 🫂";
    scheduleCakeStep(() => {
      cakePhase = "celebrating";
      cakeStage.dataset.phase = cakePhase;
      cakeStage.classList.add("is-celebrating");
      launchConfetti(140);
      cakeBirthdayReveal.hidden = false;
      revealCakeBirthdayName();
      cakeCelebrateButton.textContent = "The best birthday ever! 💗";
      cakeMessage.textContent = "HAPPY BIRTHDAY, NANDHINI! 🎂❤️";
    }, reducedMotion ? 0 : 1150);
  }, { signal });
}

enterCakeModule();
document.querySelectorAll(".nav-link[data-section]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.section === "cake") enterCakeModule();
    else leaveCakeModule();
  });
});
cakeScene.querySelectorAll(".scene-navigation [data-go]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.go === "cake") enterCakeModule();
    else leaveCakeModule();
  });
});
window.addEventListener("hashchange", () => {
  if (window.location.hash === "#cake") enterCakeModule();
  else leaveCakeModule();
});

const confettiCanvas = document.getElementById("confetti-canvas");
const confettiContext = confettiCanvas?.getContext("2d");
let confettiParticles = [];
let confettiFrame;
const maxConfettiParticles = 240;

function resizeCanvas(canvas) {
  if (!canvas) throw new Error("An animation canvas is missing.");
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width * ratio));
  const height = Math.max(1, Math.floor(rect.height * ratio));
  if (canvas.width !== width) canvas.width = width;
  if (canvas.height !== height) canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("A 2D animation context is unavailable.");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function launchConfetti(amount) {
  if (reducedMotion) return;
  if (document.querySelector(".scene.active")?.id !== "cake") return;
  try {
    if (!confettiContext) throw new Error("The confetti canvas is unavailable.");
    resizeCanvas(confettiCanvas);
    const width = confettiCanvas.clientWidth;
    const height = confettiCanvas.clientHeight;
    const colors = ["#e7c77c", "#c9baf0", "#f5e3ad", "#a99ad6", "#b18b48", "#e3dcf7"];
    const particleCount = Math.min(amount, maxConfettiParticles - confettiParticles.length);
    for (let index = 0; index < particleCount; index += 1) {
      confettiParticles.push({
        x: Math.random() * width,
        y: Math.random() * -height * .35,
        size: Math.random() * 6 + 4,
        speed: Math.random() * 2.4 + 1.5,
        drift: (Math.random() - .5) * 2.2,
        spin: Math.random() * Math.PI,
        spinSpeed: (Math.random() - .5) * .17,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > .5 ? "rect" : "circle"
      });
    }
    if (!confettiFrame) drawConfetti();
  } catch (error) {
    stopConfetti();
    reportRuntimeIssue("Birthday confetti animation failed:", error);
  }
}

function drawConfetti() {
  try {
    if (!confettiCanvas || !confettiContext) throw new Error("The confetti canvas is unavailable.");
    const width = confettiCanvas.clientWidth;
    const height = confettiCanvas.clientHeight;
    confettiContext.clearRect(0, 0, width, height);
    confettiParticles = confettiParticles.filter((particle) => particle.y < height + 20);
    confettiParticles.forEach((particle) => {
      particle.y += particle.speed;
      particle.x += particle.drift + Math.sin(particle.y / 35) * .5;
      particle.spin += particle.spinSpeed;
      confettiContext.save();
      confettiContext.translate(particle.x, particle.y);
      confettiContext.rotate(particle.spin);
      confettiContext.fillStyle = particle.color;
      if (particle.shape === "circle") {
        confettiContext.beginPath();
        confettiContext.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
        confettiContext.fill();
      } else {
        confettiContext.fillRect(-particle.size / 2, -particle.size / 3, particle.size, particle.size * .66);
      }
      confettiContext.restore();
    });
    if (confettiParticles.length) confettiFrame = requestAnimationFrame(drawConfetti);
    else {
      confettiFrame = null;
      confettiContext.clearRect(0, 0, width, height);
    }
  } catch (error) {
    stopConfetti();
    reportRuntimeIssue("Birthday confetti animation failed:", error);
  }
}

function stopConfetti() {
  if (confettiFrame) cancelAnimationFrame(confettiFrame);
  confettiFrame = null;
  confettiParticles = [];
  if (confettiContext && confettiCanvas) {
    confettiContext.clearRect(0, 0, confettiCanvas.clientWidth, confettiCanvas.clientHeight);
  }
}

const fireworksCanvas = document.getElementById("fireworks-canvas");
const fireworksContext = fireworksCanvas?.getContext("2d");
let fireworks = [];
let fireworksLastBurst = 0;

function createFirework() {
  const width = fireworksCanvas.clientWidth;
  const height = fireworksCanvas.clientHeight;
  const x = width * (.12 + Math.random() * .76);
  const y = height * (.15 + Math.random() * .48);
  const colors = ["#f5e3ad", "#e7c77c", "#c9baf0", "#9384c4", "#fff4d8"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let index = 0; index < 38; index += 1) {
    const angle = (Math.PI * 2 * index) / 38;
    const speed = 1 + Math.random() * 2.5;
    fireworks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 0, maxLife: 45 + Math.random() * 28, color, size: Math.random() * 2 + 1 });
  }
}

function drawFireworks(timestamp) {
  if (!fireworksRunning) return;
  try {
    if (!fireworksCanvas || !fireworksContext) throw new Error("The fireworks canvas is unavailable.");
    const width = fireworksCanvas.clientWidth;
    const height = fireworksCanvas.clientHeight;
    fireworksContext.clearRect(0, 0, width, height);
    if (timestamp - fireworksLastBurst > (reducedMotion ? 1800 : 780)) {
      createFirework();
      fireworksLastBurst = timestamp;
    }
    fireworks = fireworks.filter((particle) => particle.life < particle.maxLife);
    fireworks.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += .018;
      particle.life += 1;
      fireworksContext.globalAlpha = 1 - particle.life / particle.maxLife;
      fireworksContext.fillStyle = particle.color;
      fireworksContext.beginPath();
      fireworksContext.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      fireworksContext.fill();
    });
    fireworksContext.globalAlpha = 1;
    fireworksFrame = requestAnimationFrame(drawFireworks);
  } catch (error) {
    stopFireworks();
    reportRuntimeIssue("Birthday fireworks animation failed:", error);
  }
}

function startFireworks() {
  if (reducedMotion || fireworksRunning) return;
  try {
    if (!fireworksContext) throw new Error("The fireworks canvas is unavailable.");
    resizeCanvas(fireworksCanvas);
    fireworksRunning = true;
    fireworksLastBurst = 0;
    fireworksFrame = requestAnimationFrame(drawFireworks);
    launchConfetti(90);
  } catch (error) {
    stopFireworks();
    reportRuntimeIssue("Birthday fireworks animation failed:", error);
  }
}

function stopFireworks() {
  fireworksRunning = false;
  if (fireworksFrame) cancelAnimationFrame(fireworksFrame);
  fireworksFrame = null;
  fireworks = [];
  fireworksContext?.clearRect(0, 0, fireworksCanvas?.clientWidth || 0, fireworksCanvas?.clientHeight || 0);
}

document.getElementById("celebrate-again").addEventListener("click", () => {
  launchConfetti(130);
  fireworksLastBurst = 0;
});

window.addEventListener("resize", () => {
  try {
    if (fireworksRunning) resizeCanvas(fireworksCanvas);
    if (confettiParticles.length) resizeCanvas(confettiCanvas);
  } catch (error) {
    stopFireworks();
    stopConfetti();
    reportRuntimeIssue("Birthday animation resize failed:", error);
  }
});

// Start with a clear active state for assistive technology and deep links.
scenes.forEach((scene) => scene.setAttribute("aria-hidden", String(!scene.classList.contains("active"))));
if (window.location.hash && document.getElementById(window.location.hash.slice(1))?.classList.contains("scene")) {
  goToScene(window.location.hash.slice(1));
}
