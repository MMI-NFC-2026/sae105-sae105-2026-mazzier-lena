// Pages où cette lightbox est visible : cretes-du-lomont.html et raquettes-ballon-alsace.html.
(() => {
  const lightboxes = Array.from(document.querySelectorAll(".lightbox"));

  if (lightboxes.length === 0) {
    return;
  }

  const lightboxById = new Map(lightboxes.map((lightbox) => [lightbox.id, lightbox]));
  let activeLightbox = null;
  let opener = null;
  let previousBodyOverflow = "";

  lightboxes.forEach((lightbox) => {
    lightbox.setAttribute("aria-hidden", "true");
  });

  function getLightboxFromLink(link) {
    const href = link.getAttribute("href");
    return href && href.startsWith("#")
      ? lightboxById.get(href.slice(1)) || null
      : null;
  }

  function showLightbox(lightbox) {
    if (activeLightbox) {
      activeLightbox.classList.remove("is-open");
      activeLightbox.setAttribute("aria-hidden", "true");
      activeLightbox.removeAttribute("aria-modal");
    } else {
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }

    activeLightbox = lightbox;
    activeLightbox.classList.add("is-open");
    activeLightbox.setAttribute("aria-hidden", "false");
    activeLightbox.setAttribute("aria-modal", "true");
    activeLightbox.querySelector(".lightbox-fermer").focus();
  }

  function closeLightbox() {
    if (!activeLightbox) {
      return;
    }

    activeLightbox.classList.remove("is-open");
    activeLightbox.setAttribute("aria-hidden", "true");
    activeLightbox.removeAttribute("aria-modal");
    activeLightbox = null;
    document.body.style.overflow = previousBodyOverflow;

    if (opener) {
      opener.setAttribute("aria-expanded", "false");
      opener.focus();
      opener = null;
    }
  }

  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest("a") : null;

    if (!link) {
      return;
    }

    if (link.matches('a[id^="vignette-"][href^="#photo-"]')) {
      const lightbox = getLightboxFromLink(link);

      if (lightbox) {
        event.preventDefault();

        if (!activeLightbox) {
          opener = link;
          opener.setAttribute("aria-haspopup", "dialog");
          opener.setAttribute("aria-expanded", "true");
        }

        showLightbox(lightbox);
      }

      return;
    }

    if (!activeLightbox || !activeLightbox.contains(link)) {
      return;
    }

    if (link.matches(".lightbox-fermer, .lightbox-fond")) {
      event.preventDefault();
      closeLightbox();
      return;
    }

    if (link.matches(".lightbox-precedente, .lightbox-suivante")) {
      const lightbox = getLightboxFromLink(link);

      if (lightbox) {
        event.preventDefault();
        showLightbox(lightbox);
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!activeLightbox) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const selector = event.key === "ArrowLeft"
        ? ".lightbox-precedente"
        : ".lightbox-suivante";
      const lightbox = getLightboxFromLink(activeLightbox.querySelector(selector));

      if (lightbox) {
        event.preventDefault();
        showLightbox(lightbox);
      }

      return;
    }

    if (event.key === "Tab") {
      const focusable = Array.from(
        activeLightbox.querySelectorAll('a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])')
      ).filter((element) => element.getClientRects().length > 0);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!activeLightbox.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
