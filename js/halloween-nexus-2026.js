
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     VISOR DE FOTOGRAFÍAS
  ====================================== */

  const lightbox = document.getElementById("hnLightbox");
  const lightboxImage = document.getElementById("hnLightboxImage");
  const closeButton = lightbox?.querySelector(".hn-lightbox-close");

  if (lightbox && lightboxImage && closeButton) {

    const photoButtons = document.querySelectorAll(".hn-photo");

    photoButtons.forEach((button) => {

      button.addEventListener("click", () => {

        const imagePath = button.dataset.full;

        if (
          !imagePath ||
          button.classList.contains("hn-image-missing")
        ) {
          return;
        }

        const thumbnail = button.querySelector("img");

        lightboxImage.src = imagePath;

        lightboxImage.alt = thumbnail
          ? thumbnail.alt
          : "Fotografía de Halloween Nexus 2026";

        if (typeof lightbox.showModal === "function") {
          lightbox.showModal();
        }

      });

    });


    /* CERRAR EL VISOR */

    const closeLightbox = () => {

      if (lightbox.open) {
        lightbox.close();
      }

      lightboxImage.removeAttribute("src");

    };

    closeButton.addEventListener("click", closeLightbox);


    /* CERRAR AL PULSAR FUERA DE LA IMAGEN */

    lightbox.addEventListener("click", (event) => {

      if (event.target === lightbox) {
        closeLightbox();
      }

    });


    /* LIMPIAR LA IMAGEN AL CERRAR */

    lightbox.addEventListener("close", () => {

      lightboxImage.removeAttribute("src");

    });

  }


  /* =====================================
     DETECTAR FOTOGRAFÍAS PENDIENTES
  ====================================== */

  const images = document.querySelectorAll(
    ".halloween-page .hn-photo img"
  );

  images.forEach((img) => {

    const markAsMissing = () => {

      const photoButton = img.closest(".hn-photo");

      if (!photoButton) {
        return;
      }

      photoButton.classList.add("hn-image-missing");
      photoButton.removeAttribute("data-full");

    };

    img.addEventListener("error", markAsMissing);

    if (img.complete && img.naturalWidth === 0) {
      markAsMissing();
    }

  });


  /* =====================================
     DETECTAR VIDEOS PENDIENTES
  ====================================== */

  const videos = document.querySelectorAll(
    ".halloween-page .hn-video-card video"
  );

  videos.forEach((video) => {

    const card = video.closest(".hn-video-card");

    video.addEventListener("error", () => {

      if (card) {
        card.hidden = true;
      }

    });

    const source = video.querySelector("source");

    if (source) {

      source.addEventListener("error", () => {

        if (card) {
          card.hidden = true;
        }

      });

    }


    /* EVITAR REPRODUCCIÓN SIMULTÁNEA */

    video.addEventListener("play", () => {

      videos.forEach((otherVideo) => {

        if (
          otherVideo !== video &&
          !otherVideo.paused
        ) {
          otherVideo.pause();
        }

      });

    });

  });

});
