document.addEventListener("DOMContentLoaded", () => {
  // ESRF video switcher (Run 1 / Run 2)
  const video = document.getElementById("esrf-video");
  const switchButtons = document.querySelectorAll(".switch-btn");

  if (video && switchButtons.length) {
    switchButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSrc = btn.dataset.video;
        const nextPoster = btn.dataset.poster;
        const sourceEl = video.querySelector("source");

        if (!nextSrc || (sourceEl && sourceEl.getAttribute("src") === nextSrc)) {
          return;
        }

        switchButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (nextPoster) {
          video.setAttribute("poster", nextPoster);
        }
        if (sourceEl) {
          sourceEl.setAttribute("src", nextSrc);
        } else {
          video.src = nextSrc;
        }

        video.muted = true;
        video.load();
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      });
    });
  }

  // Cyclistic preview / interactive Tableau toggle
  const cyclisticBtns = document.querySelectorAll(".cyclistic-switch-btn");
  const cyclisticPreview = document.getElementById("cyclistic-preview");
  const cyclisticLive = document.getElementById("cyclistic-live");
  const tableauIframe = document.getElementById("tableau-iframe");

  if (cyclisticBtns.length && cyclisticPreview && cyclisticLive && tableauIframe) {
    cyclisticBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;
        cyclisticBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        if (mode === "live") {
          if (!tableauIframe.getAttribute("src") && tableauIframe.dataset.src) {
            tableauIframe.setAttribute("src", tableauIframe.dataset.src);
          }
          cyclisticPreview.hidden = true;
          cyclisticLive.hidden = false;
        } else {
          cyclisticLive.hidden = true;
          cyclisticPreview.hidden = false;
        }
      });
    });
  }

  // Lightbox for project figures
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const zoomTriggers = document.querySelectorAll(".zoom-trigger");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImg) lightboxImg.src = "";
  }

  if (lightbox && lightboxImg && lightboxCaption) {
    zoomTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const imgSrc = trigger.dataset.img;
        const caption = trigger.dataset.caption || "";
        const innerImg = trigger.querySelector("img");

        lightboxImg.src = imgSrc || "";
        lightboxImg.alt = innerImg ? innerImg.alt : caption;
        lightboxCaption.textContent = caption;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }
});
