document.addEventListener("DOMContentLoaded", () => {
  // Menú de navegación adaptable a móviles.
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("active");
      menuToggle.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  // Compatibilidad con la página histórica de 2026 si conserva la cuenta regresiva.
  const daysElement = document.getElementById("days");
  const hoursElement = document.getElementById("hours");
  const minutesElement = document.getElementById("minutes");
  const secondsElement = document.getElementById("seconds");
  const countdownElements = [daysElement, hoursElement, minutesElement, secondsElement];

  if (countdownElements.every(Boolean)) {
    const eventDate = new Date("2026-10-04T00:00:00-06:00").getTime();

    function updateCountdown() {
      const distance = eventDate - Date.now();

      if (distance <= 0) {
        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";
        return;
      }

      const days = Math.floor(distance / 86400000);
      const hours = Math.floor((distance % 86400000) / 3600000);
      const minutes = Math.floor((distance % 3600000) / 60000);
      const seconds = Math.floor((distance % 60000) / 1000);

      daysElement.textContent = String(days).padStart(2, "0");
      hoursElement.textContent = String(hours).padStart(2, "0");
      minutesElement.textContent = String(minutes).padStart(2, "0");
      secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  // Año automático del pie de página.
  const currentYear = new Date().getFullYear();
  const footerSmall = document.querySelector(".footer small");

  if (footerSmall) {
    footerSmall.textContent = `© ${currentYear} NEXUS. Todos los derechos reservados.`;
  }
});
