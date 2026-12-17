(function () {
  "use strict";

  // Introducir aquí el número internacional, sin espacios ni signos, cuando esté definido.
  const WHATSAPP_NUMBER = "524772843465";
  const WHATSAPP_MESSAGE = "Hola, me gustaría obtener más información sobre Fundación Veamos México.";

  const whatsappButton = document.querySelector(".whatsapp-float");
  if (whatsappButton) {
    const normalizedNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

    if (normalizedNumber) {
      whatsappButton.href = "https://api.whatsapp.com/send/?phone=" + normalizedNumber + "&text=" + encodeURIComponent(WHATSAPP_MESSAGE);
      whatsappButton.target = "_blank";
      whatsappButton.rel = "noopener noreferrer";
    } else {
      whatsappButton.setAttribute("aria-label", "WhatsApp: número pendiente de configuración");
      whatsappButton.addEventListener("click", function (event) {
        event.preventDefault();
      });
    }
  }

  document.querySelectorAll(".transforming__video[data-youtube-id]").forEach(function (videoButton) {
    videoButton.addEventListener("click", function () {
      const videoId = videoButton.dataset.youtubeId;
      const iframe = document.createElement("iframe");

      iframe.className = "transforming__video-frame";
      iframe.src = "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1&rel=0";
      iframe.title = "Transformando vidas | Fundación Veamos México";
      iframe.loading = "lazy";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;

      videoButton.replaceWith(iframe);
    }, { once: true });
  });

  const topbar = document.querySelector(".topbar");
  const brand = document.querySelector(".brand");
  const scrollThreshold = 40;

  function updateHeaderState() {
    const isScrolled = window.scrollY > scrollThreshold;

    topbar.classList.toggle("is-scrolled", isScrolled);
    brand.classList.toggle("is-scrolled", isScrolled);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
    const linkPage = link.getAttribute("href").split("/").pop();
    const isCurrentPage = linkPage === currentPage || (currentPage === "" && linkPage === "index.html");

    link.classList.toggle("active", isCurrentPage);
    if (isCurrentPage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      const menu = document.querySelector(".navbar-collapse.show");
      if (menu && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  const counters = document.querySelectorAll(".impact-card strong[data-target], .impact-figure__content strong[data-target]");
  const counterSections = document.querySelectorAll(".impact, .impact-figures");
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    counters.forEach(function (counter) {
      const target = Number(counter.dataset.target);
      const prefix = counter.textContent.trim().startsWith("+") ? "+" : "";
      const suffix = counter.dataset.suffix || "";
      const duration = 1800;
      const startTime = performance.now();

      function updateCounter(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(target * easedProgress);

        counter.textContent = prefix + currentValue.toLocaleString("en-US") + suffix;

        if (progress < 1) {
          window.requestAnimationFrame(updateCounter);
        }
      }

      window.requestAnimationFrame(updateCounter);
    });
  }

  if (counterSections.length && counters.length) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      counters.forEach(function (counter) {
        const prefix = counter.textContent.trim().startsWith("+") ? "+" : "";
        const suffix = counter.dataset.suffix || "";
        counter.textContent = prefix + Number(counter.dataset.target).toLocaleString("en-US") + suffix;
      });
      countersStarted = true;
    } else if ("IntersectionObserver" in window) {
      const counterObserver = new IntersectionObserver(function (entries, observer) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          animateCounters();
          observer.disconnect();
        }
      }, { threshold: 0.35 });

      counterSections.forEach(function (section) {
        counterObserver.observe(section);
      });
    } else {
      animateCounters();
    }
  }

  const locationSelect = document.querySelector("#locationSelect");
  const locationResults = document.querySelector("#locationResults");

  const clinicsByLocation = {
    leon: [
      { name: "FVM Campestre", address: "Av. Paseo del Moral 819-Local C y G, Valle del Campestre, León, Gto.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicaleoncampestre@fundacionveamosmexico.com.mx" },
      { name: "FVM Centro", address: "C. Pino Suárez 201, Centro, 37000 León de los Aldama, Gto.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicaleoncentro@fundacionveamosmexico.com.mx" },
      { name: "FVM Delta", address: "Blvd. Delta 806, Valle Delta, León, Gto.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicaleondelta@fundacionveamosmexico.com.mx" },
      { name: "FVM Cruz Roja", address: "C. Pino Suárez 201, Centro, 37000 León de los Aldama, Gto.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicaleoncruzroja@fundacionveamosmexico.com.mx" }
    ],
    guanajuato: [
      { name: "FVM Guanajuato Capital", address: "Plaza El Cantador, segundo piso, Guanajuato Capital.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicaguanajuato@fundacionveamosmexico.com.mx" }
    ],
    celaya: [
      { name: "FVM Celaya", address: "Av. Ferrocarril Central 705, Col. Los Laureles, Torre MAC 2.0, 3er piso, consultorio 325, Celaya, Gto.", phone: "461 179 9920", phoneLink: "4611799920", email: "clinicacelaya@fundacionveamosmexico.com.mx" }
    ],
    lagos: [
      { name: "FVM Lagos de Moreno", address: "Calle Benito Juárez #246, int. 4 y 6, zona centro, Lagos de Moreno, Jal.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicalagos@fundacionveamosmexico.com.mx" }
    ],
    "san-felipe": [
      { name: "FVM San Felipe", address: "Plaza Vianney, Álvaro Obregón 112, Col. Centro, San Felipe, Gto.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicasanfelipe@fundacionveamosmexico.com.mx" }
    ],
    "san-miguel": [
      { name: "FVM San Miguel de Allende", address: "Plaza Magnolias Local 10, Calle del Conde, esq. Camino Antiguo a Querétaro, San Miguel, Gto.", phone: "461 179 9920", phoneLink: "4611799920", email: "clinicasanmigueldeallende@fundacionveamosmexico.com.mx" }
    ],
    "la-piedad": [
      { name: "FVM La Piedad", address: "Jerecuaro 610, Santa Ana Pacueco.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicalapiedad@fundacionveamosmexico.com.mx" }
    ],
    salamanca: [
      { name: "FVM Salamanca", address: "Tampico 706 A1, Col. Bellavista, Salamanca, Gto.", phone: "461 179 9920", phoneLink: "4611799920", email: "clinicasalamanca@fundacionveamosmexico.com.mx" }
    ],
    caritas: [
      { name: "FVM Cáritas", address: "C. Pino Suárez 201, Centro, 37000 León de los Aldama, Gto.", phone: "477 284 3465", phoneLink: "4772843465", email: "clinicaleoncaritas@fundacionveamosmexico.com.mx" }
    ],
    saltillo: [
      { name: "FVM Saltillo", address: "Blvd Jose Maria Rodriguez 445 Fracc Los lagos residencial, 25250, Saltilo Coahuila.", phone: "844 492 2728", phoneLink: "8444922728", email: "clinicasaltillo@fundacionveamosmexico.com.mx" },
      { name: "FVM Ramos Arizpe", address: "Calle Blvd. Jaime Benavides Pompa, Plaza Ramos, Ramos Arizpe, Coah.", phone: "844 492 2728", phoneLink: "8444922728", email: "clinicaramosarizpe@fundacionveamosmexico.com.mx" },
      { name: "FVM Nogalera", address: "Perif. Luis Echeverría 1474-1, Plaza Nogalera, Saltillo, Coah.", phone: "844 492 2728", phoneLink: "8444922728", email: "clinicanogalera@fundacionveamosmexico.com.mx" }
    ]
  };

  function renderLocations(location) {
    if (!locationResults) return;

    if (!location) {
      locationResults.innerHTML = "<p class=\"locations__empty\">Selecciona una ciudad o municipio para ver los puntos de atención.</p>";
      return;
    }

    const clinics = clinicsByLocation[location] || [];
    locationResults.innerHTML = clinics.map(function (clinic) {
      const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(clinic.name + ", " + clinic.address);
      const whatsappUrl = "https://api.whatsapp.com/send/?phone=52" + clinic.phoneLink + "&text=" + encodeURIComponent("Hola, me gustaría solicitar una cita en " + clinic.name + ".");

      return `<article class="location-card">
        <h3 class="location-card__title"><i class="fa-solid fa-house-medical" aria-hidden="true"></i>${clinic.name}</h3>
        <p class="location-card__address">${clinic.address}<br><strong>Tel. ${clinic.phone}</strong></p>
        <a class="location-card__email" href="mailto:${clinic.email}">${clinic.email}</a>
        <div class="location-card__actions">
          <a class="location-card__action" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
          <a class="location-card__action" href="tel:+52${clinic.phoneLink}">Llamar</a>
          <a class="location-card__action" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">Solicitar cita</a>
        </div>
      </article>`;
    }).join("");
  }

  if (locationSelect) {
    renderLocations("");
    locationSelect.addEventListener("change", function (event) {
      renderLocations(event.target.value);
    });
  }
})();
