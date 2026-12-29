// ===== 1. CORAZÓN INTERACTIVO =====
const heartScreen = document.getElementById("heart-screen");
const revealScreen = document.getElementById("reveal-screen");
const mainContent = document.getElementById("main-content");
const heartBtn = document.getElementById("heart-btn");
const heartFill = document.getElementById("heart-fill");
const heartProgress = document.getElementById("heart-progress");

let progress = 0;
heartBtn.addEventListener("click", () => {
  progress = Math.min(100, progress + 25);
  const newY = 90 - (90 * progress) / 100;
  heartFill.setAttribute("y", newY);
  heartProgress.textContent = `${progress}%`;

  if (progress >= 100) {
    setTimeout(() => {
      heartScreen.classList.remove("active");
      revealScreen.classList.add("active");
      setTimeout(() => {
        revealScreen.classList.remove("active");
        mainContent.classList.remove("hidden");
        window.scrollTo({ top: 0 });
      }, 2200);
    }, 350);
  }
});

// ===== 4. REPRODUCTOR DE CANCIÓN (ESTILO SPOTIFY) =====
const bgAudio = document.getElementById("bg-audio");
const playSongBtn = document.getElementById("play-song-btn");
const spotifyPlaySync = document.getElementById("spotify-play-sync");
const spotifySaveBtn = document.getElementById("spotify-save-btn");
const discArt = document.getElementById("disc-art");
const spotifyCard = document.querySelector(".spotify-card");

function updateSongUI(isPlaying) {
  playSongBtn.textContent = isPlaying ? "❚❚" : "▶";
  spotifyPlaySync.textContent = isPlaying ? "❚❚" : "▶";
  discArt.classList.toggle("spinning", isPlaying);
  if (spotifyCard) spotifyCard.classList.toggle("is-playing", isPlaying);
}

function toggleSong() {
  if (bgAudio.paused) {
    bgAudio.play().then(() => updateSongUI(true)).catch(() => updateSongUI(false));
  } else {
    bgAudio.pause();
    updateSongUI(false);
  }
}

playSongBtn.addEventListener("click", toggleSong);
spotifyPlaySync.addEventListener("click", toggleSong);
bgAudio.addEventListener("ended", () => updateSongUI(false));

if (spotifySaveBtn) {
  spotifySaveBtn.addEventListener("click", () => {
    const saved = spotifySaveBtn.dataset.saved === "true";
    spotifySaveBtn.dataset.saved = saved ? "false" : "true";
    spotifySaveBtn.innerHTML = saved
      ? '<span class="plus-circle">+</span> Guardar en Spotify'
      : '<span class="plus-circle">✓</span> Guardado en Spotify';
  });
}

// ===== 5. CARRUSEL DE FOTOS =====
const track = document.getElementById("carousel-track");
const slides = document.querySelectorAll(".carousel-slide");
const dotsContainer = document.getElementById("carousel-dots");
const prevBtn = document.getElementById("prev-slide");
const nextBtn = document.getElementById("next-slide");
let currentSlide = 0;

slides.forEach((_, idx) => {
  const dot = document.createElement("button");
  if (idx === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToSlide(idx));
  dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === currentSlide));
}

prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));

let startX = 0;
track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; });
track.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (diff < -40) goToSlide(currentSlide + 1);
  if (diff > 40) goToSlide(currentSlide - 1);
});

// ===== 7. CONTADOR DE DÍAS JUNTOS =====
const startDate = new Date(2026, 9, 31); // 31 de octubre de 2026
const readingDate = new Date(2026, 11, 31); // 31 de diciembre de 2026
const today = new Date();

const targetDate = today < readingDate ? readingDate : today;
const startUTC = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
const targetUTC = Date.UTC(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());
const diffDays = Math.floor((targetUTC - startUTC) / (1000 * 60 * 60 * 24));

document.getElementById("days-counter").textContent = Math.max(0, diffDays);

// ===== 8. NOTA DE VOZ =====
const voiceAudio = document.getElementById("voice-audio");
const voiceBtn = document.getElementById("voice-btn");
const voiceWave = document.getElementById("voice-wave");
const voiceTime = document.getElementById("voice-time");

voiceBtn.addEventListener("click", () => {
  if (voiceAudio.paused) {
    voiceAudio.play().catch(() => {});
    voiceBtn.textContent = "❚❚";
    voiceWave.classList.add("playing");
  } else {
    voiceAudio.pause();
    voiceBtn.textContent = "▶";
    voiceWave.classList.remove("playing");
  }
});

voiceAudio.addEventListener("timeupdate", () => {
  const mins = Math.floor(voiceAudio.currentTime / 60);
  const secs = Math.floor(voiceAudio.currentTime % 60).toString().padStart(2, "0");
  voiceTime.textContent = `${mins}:${secs}`;
});

voiceAudio.addEventListener("ended", () => {
  voiceBtn.textContent = "▶";
  voiceWave.classList.remove("playing");
});

// ===== 9, 10, 11. SORPRESA, QUIZ Y VALE =====
const quizQuestions = [
  {
    q: "¿Dónde fue nuestro primer beso?",
    options: [
      { label: "A. Cafetería Salud", correct: true },
      { label: "B. Buenavista", correct: false },
      { label: "C. Parque cerca de tu casa", correct: false },
      { label: "D. Pensión", correct: false }
    ]
  },
  {
    q: "¿Cuál fue la primera Monster que te regalé?",
    options: [
      { label: "A. Blanca", correct: false },
      { label: "B. Morada", correct: true },
      { label: "C. Rosada", correct: false },
      { label: "D. Guayaba", correct: false }
    ]
  },
  {
    q: "¿Dónde hablamos por primera vez de nuestros sentimientos?",
    options: [
      { label: "A. La U", correct: false },
      { label: "B. Buenavista", correct: true },
      { label: "C. Camino al CC", correct: false },
      { label: "D. Por chat", correct: false }
    ]
  },
  {
    q: "¿Cuáles son nuestros planes para el futuro?",
    options: [
      { label: "A. Casarnos", correct: false },
      { label: "B. Estar siempre juntos", correct: false },
      { label: "C. Amarnos hasta el final de nuestros días", correct: false },
      { label: "D. Todas las anteriores", correct: true }
    ]
  }
];

const surpriseIntro = document.getElementById("surprise-intro");
const quizSection = document.getElementById("quiz-section");
const couponSection = document.getElementById("coupon-section");
const quizDots = document.getElementById("quiz-dots");
const quizStep = document.getElementById("quiz-step");
const quizQuestion = document.getElementById("quiz-question");
const quizOptions = document.getElementById("quiz-options");

let currentQuiz = 0;

document.getElementById("start-quiz-btn").addEventListener("click", () => {
  surpriseIntro.classList.add("hidden");
  quizSection.classList.remove("hidden");
  currentQuiz = 0;
  renderQuiz();
});

function renderQuiz() {
  const item = quizQuestions[currentQuiz];
  quizStep.textContent = `PREGUNTA ${currentQuiz + 1} DE ${quizQuestions.length}`;
  quizQuestion.textContent = item.q;

  quizDots.innerHTML = "";
  quizQuestions.forEach((_, idx) => {
    const dot = document.createElement("span");
    if (idx === currentQuiz) dot.classList.add("active");
    quizDots.appendChild(dot);
  });

  quizOptions.innerHTML = "";
  item.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      if (!opt.correct) {
        btn.classList.add("wrong");
        btn.textContent = `${opt.label} · Intenta otra`;
        setTimeout(() => {
          btn.classList.remove("wrong");
          btn.textContent = opt.label;
        }, 700);
        return;
      }

      btn.classList.add("selected");
      setTimeout(() => {
        if (currentQuiz < quizQuestions.length - 1) {
          currentQuiz++;
          renderQuiz();
        } else {
          quizSection.classList.add("hidden");
          couponSection.classList.remove("hidden");
        }
      }, 400);
    });
    quizOptions.appendChild(btn);
  });
}

document.getElementById("back-to-gift-btn").addEventListener("click", () => {
  couponSection.classList.add("hidden");
  surpriseIntro.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  
});

// ===== EXTRAS VISUALES Y AUDIO =====
(() => {
  // 1. Barra de progreso superior
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  document.body.appendChild(bar);

  window.addEventListener("scroll", () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });

  // 2. Partículas suaves del End
  const layer = document.createElement("div");
  layer.className = "end-particles";
  document.body.appendChild(layer);

  const colors = ["#c77dff", "#ff2a6d", "#00f5d4", "#e0aaff"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("span");
    p.className = "end-particle";
    const size = 3 + (i % 4);
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${(i * 5.7) % 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.boxShadow = `0 0 8px ${colors[i % colors.length]}`;
    p.style.animationDuration = `${9 + (i % 7)}s`;
    p.style.animationDelay = `${(i % 6) * 1.1}s`;
    layer.appendChild(p);
  }

  // 3. Evitar que suenen la canción y la nota de voz a la vez
  const songEl = document.getElementById("bg-audio");
  const voiceEl = document.getElementById("voice-audio");
  const voiceBtnEl = document.getElementById("voice-btn");
  const voiceWaveEl = document.getElementById("voice-wave");
  const discEl = document.getElementById("disc-art");
  const playBtnEl = document.getElementById("play-song-btn");
  const spotifyBtnEl = document.getElementById("spotify-play-sync");
  const spotifyCardEl = document.querySelector(".spotify-card");

  if (songEl && voiceEl) {
    songEl.addEventListener("play", () => {
      if (!voiceEl.paused) {
        voiceEl.pause();
        if (voiceBtnEl) voiceBtnEl.textContent = "▶";
        if (voiceWaveEl) voiceWaveEl.classList.remove("playing");
      }
    });

    voiceEl.addEventListener("play", () => {
      if (!songEl.paused) {
        songEl.pause();
        if (playBtnEl) playBtnEl.textContent = "▶";
        if (spotifyBtnEl) spotifyBtnEl.textContent = "▶";
        if (discEl) discEl.classList.remove("spinning");
        if (spotifyCardEl) spotifyCardEl.classList.remove("is-playing");
      }
    });
  }

  // 4. Lluvia de corazones cuando aparece el cupón
  const couponEl = document.getElementById("coupon-section");
  if (couponEl) {
    let celebrated = false;
    const obs = new MutationObserver(() => {
      if (!couponEl.classList.contains("hidden") && !celebrated) {
        celebrated = true;
        const burst = document.createElement("div");
        burst.className = "celebration-layer";
        document.body.appendChild(burst);

        const icons = ["♥", "💜", "✦", "♡"];
        for (let i = 0; i < 28; i++) {
          const piece = document.createElement("span");
          piece.className = "celebration-piece";
          piece.textContent = icons[i % icons.length];
          piece.style.left = `${Math.random() * 100}%`;
          piece.style.animationDelay = `${Math.random() * 0.7}s`;
          piece.style.color = i % 2 === 0 ? "#ff2a6d" : "#c77dff";
          burst.appendChild(piece);
        }
        setTimeout(() => burst.remove(), 3400);
      }
    });
    obs.observe(couponEl, { attributes: true, attributeFilter: ["class"] });
  }
})();