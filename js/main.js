const musicStatus = document.querySelector("[data-music-status]");
const trackButtons = document.querySelectorAll("[data-track-toggle]");
const audioTracks = document.querySelectorAll("[data-audio-track]");

const trackCopy = {
  soundtrack: {
    idle: "Tocar trilha sonora",
    playing: "Pausar trilha sonora",
    status: "A trilha sonora está tocando com carinho."
  },
  song: {
    idle: "Ouvir música cantada",
    playing: "Pausar música cantada",
    status: "A música cantada está tocando com carinho."
  }
};

function setMusicStatus(message) {
  if (!musicStatus) return;
  musicStatus.textContent = message;
}

function audioFor(trackName) {
  return document.querySelector(`[data-audio-track="${trackName}"]`);
}

function resetButton(button) {
  const trackName = button.dataset.trackToggle;
  const label = button.querySelector("[data-track-label]");
  button.setAttribute("aria-pressed", "false");
  if (label && trackCopy[trackName]) label.textContent = trackCopy[trackName].idle;
}

function markButtonPlaying(button) {
  const trackName = button.dataset.trackToggle;
  const label = button.querySelector("[data-track-label]");
  button.setAttribute("aria-pressed", "true");
  if (label && trackCopy[trackName]) label.textContent = trackCopy[trackName].playing;
}

function stopOtherTracks(activeTrackName) {
  audioTracks.forEach((track) => {
    if (track.dataset.audioTrack === activeTrackName) return;
    track.pause();
    track.currentTime = 0;
  });

  trackButtons.forEach((button) => {
    if (button.dataset.trackToggle !== activeTrackName) resetButton(button);
  });
}

trackButtons.forEach((button) => {
  const trackName = button.dataset.trackToggle;
  const audio = audioFor(trackName);

  button.addEventListener("click", async () => {
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      resetButton(button);
      setMusicStatus("");
      return;
    }

    stopOtherTracks(trackName);

    try {
      await audio.play();
      markButtonPlaying(button);
      setMusicStatus(trackCopy[trackName]?.status || "");
    } catch (error) {
      resetButton(button);
      setMusicStatus("Não consegui tocar esse áudio agora. Verifique o arquivo em assets/music.");
    }
  });

  audio?.addEventListener("ended", () => {
    resetButton(button);
    setMusicStatus("");
  });
});

const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const closeButton = document.querySelector("[data-lightbox-close]");
const memoryCards = document.querySelectorAll("[data-full]");

function openLightbox(card) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;

  lightboxImage.src = card.dataset.full;
  lightboxImage.alt = card.querySelector("img")?.alt || "";
  lightboxCaption.textContent = card.dataset.caption || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeButton?.focus();
}

function closeLightbox() {
  if (!lightbox || !lightboxImage) return;

  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

memoryCards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

closeButton?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
});
