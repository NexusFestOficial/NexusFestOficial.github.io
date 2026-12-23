
document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     VISOR DE FOTOGRAFÍAS
  ====================================== */

  const lightbox = document.getElementById("nfLightbox");
  const lightboxImage = document.getElementById("nfLightboxImage");
  const closeButton = lightbox?.querySelector(".nf-lightbox-close");

  if (lightbox && lightboxImage && closeButton) {

    const photoButtons = document.querySelectorAll(".nf-photo");

    photoButtons.forEach((button) => {

      button.addEventListener("click", () => {

        const imagePath = button.dataset.full;

        if (!imagePath || button.classList.contains("nf-image-missing")) {
          return;
        }

        lightboxImage.src = imagePath;

        const thumbnail = button.querySelector("img");

        lightboxImage.alt = thumbnail
          ? thumbnail.alt
          : "Fotografía de NEXUS FEST 2026";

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


    /* CERRAR AL HACER CLIC FUERA DE LA IMAGEN */

    lightbox.addEventListener("click", (event) => {

      if (event.target === lightbox) {
        closeLightbox();
      }

    });


    /* LIMPIAR LA IMAGEN AL CERRAR */

    lightbox.addEventListener("close", () => {

      lightboxImage.removeAttribute("src");

    });


    /* CERRAR CON ESCAPE */

    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape" && lightbox.open) {
        closeLightbox();
      }

    });

  }


  /* =====================================
     DETECTAR FOTOGRAFÍAS PENDIENTES
  ====================================== */

  const images = document.querySelectorAll(
    ".nexus-archive-page img"
  );

  images.forEach((img) => {

    img.addEventListener("error", () => {

      const photoButton = img.closest(".nf-photo");

      if (photoButton) {

        photoButton.classList.add("nf-image-missing");

        photoButton.removeAttribute("data-full");

        return;

      }

      if (img.classList.contains("nf-hero-logo")) {
        img.classList.add("nf-image-missing");
      }

    });

  });


  /* =====================================
     CONTROL DE REPRODUCCIÓN DE VIDEOS
  ====================================== */

  const videos = document.querySelectorAll(
    ".nexus-archive-page video"
  );

  videos.forEach((video) => {

    video.addEventListener("play", () => {

      videos.forEach((otherVideo) => {

        if (otherVideo !== video && !otherVideo.paused) {
          otherVideo.pause();
        }

      });

    });

  });

});
