/**
 * ============================================================================
 * CONTROL DE RESTAURACIÓN DE SCROLL (INICIAR SIEMPRE EN PORTADA AL RECARGAR)
 * ============================================================================
 */
if ("history" in window && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});

window.addEventListener("load", () => {
  if (window.location.hash && history.replaceState) {
    history.replaceState("", document.title, window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
});

/**
 * ============================================================================
 * CONFIGURACIÓN DE FOTOGRAFÍAS - EDITA FÁCILMENTE AQUÍ TUS ARCHIVOS LOCALES
 * ============================================================================
 * Puedes agregar o quitar fotografías libremente añadiendo objetos a este array.
 * El sistema generará automáticamente la estructura del collage y el visor Lightbox.
 * 
 * Propiedades:
 * - src: Ruta local a la imagen en tu computadora ("images/foto.JPG")
 * - size: Proporción artística dentro de la cuadrícula de 12 columnas:
 *         "col-span-7", "col-span-5", "col-span-8", "col-span-4", "col-span-6"
 * - animation: Tipo de animación y deslizamiento en scroll:
 *              "reveal-slide-up" (aparecer desde abajo), 
 *              "reveal-slide-left" (deslizarse desde la izquierda),
 *              "reveal-slide-right" (deslizarse desde la derecha),
 *              "reveal-zoom-in" (aparecer con expansión de zoom)
 * ============================================================================
 */
const photos = [
  { 
    src: "images/ea712036-a2a5-47bb-932c-d542881019bd.JPG", 
    size: "col-span-7",
    animation: "reveal-slide-up"
  },
  { 
    src: "images/35a0497b-88c8-45a8-aa65-091b4ff12227.JPG", 
    size: "col-span-5",
    animation: "reveal-slide-left"
  },
  { 
    src: "images/434c25cb-b2cb-4d8c-af8b-48304661b9f0.JPG", 
    size: "col-span-4",
    animation: "reveal-slide-right"
  },
  { 
    src: "images/46e1981f-466a-4567-8fdd-e915b2046eb0.JPG", 
    size: "col-span-8",
    animation: "reveal-zoom-in"
  },
  { 
    src: "images/5fe49cb3-9394-444d-a597-10de8bf3dd23.JPG", 
    size: "col-span-6",
    animation: "reveal-slide-left"
  },
  { 
    src: "images/6999db9c-1ade-4810-87c8-dc012e00379b.JPG", 
    size: "col-span-6",
    animation: "reveal-slide-right"
  },
  { 
    src: "images/aa304198-63dc-4feb-8811-0bf0c8692e70.JPG", 
    size: "col-span-5",
    animation: "reveal-zoom-in"
  },
  { 
    src: "images/abfce60b-b203-4c1d-b9bb-a9736a5f4d5d.JPG", 
    size: "col-span-7",
    animation: "reveal-slide-left"
  },
  { 
    src: "images/e65dce42-a7d5-4853-9b92-ebcd6f118a8a.JPG", 
    size: "col-span-8",
    animation: "reveal-slide-right"
  },
  { 
    src: "images/f91871ab-d368-4d43-bb80-59d36373c7b2.JPG", 
    size: "col-span-4",
    animation: "reveal-slide-up"
  }
];

/* ============================================================================
   LÓGICA DEL SISTEMA (GENERADOR AUTOMÁTICO, LIGHTBOX & SCROLL REVEAL)
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const collageContainer = document.getElementById("collage-container");
  const modal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  const btnClose = document.getElementById("lightbox-close");
  
  let currentIndex = 0;

  /**
   * 1. Generador del Collage Fotográfico
   * Inyecta dinámicamente las tarjetas sin repetir código en HTML y con clases de animación
   */
  function renderCollage() {
    if (!collageContainer) return;
    collageContainer.innerHTML = "";

    photos.forEach((photo, idx) => {
      const src = typeof photo === "string" ? photo : photo.src;
      const sizeClass = photo.size || "col-span-6";
      const animClass = photo.animation || "reveal-slide-up";

      const item = document.createElement("article");
      item.className = `collage-item ${sizeClass} scroll-reveal ${animClass}`;
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.setAttribute("aria-label", `Ampliar fotografía #${idx + 1} en pantalla completa`);
      item.dataset.index = idx;

      item.innerHTML = `
        <div class="collage-img-box">
          <img 
            src="${src}" 
            alt="Fotografía #${idx + 1} de la colección de Mareva" 
            loading="lazy" 
            decoding="async" 
            class="collage-img"
          />
        </div>
        <div class="collage-caption">
          <span class="photo-num-badge">0${idx + 1} //</span>
        </div>
      `;

      // Eventos de apertura (Clic y Teclado Accesible)
      item.addEventListener("click", () => openLightbox(idx));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      collageContainer.appendChild(item);
    });
  }

  /**
   * 2. Controladores del Lightbox (Visor de Alto Rendimiento)
   */
  function openLightbox(index) {
    if (!modal) return;
    currentIndex = index;
    updateLightboxContent();
    modal.showModal();
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!modal) return;
    modal.close();
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const photo = photos[currentIndex];
    const src = typeof photo === "string" ? photo : photo.src;

    // Efecto de desvanecimiento ultra-suave al cambiar de foto
    lightboxImg.style.opacity = "0";
    setTimeout(() => {
      lightboxImg.src = src;
      lightboxImg.alt = `Fotografía #${currentIndex + 1} de la colección`;
      if (lightboxCounter) {
        lightboxCounter.textContent = `${(currentIndex + 1).toString().padStart(2, "0")} // ${photos.length.toString().padStart(2, "0")}`;
      }
      lightboxImg.style.opacity = "1";
    }, 150);
  }

  function nextPhoto() {
    currentIndex = (currentIndex + 1) % photos.length;
    updateLightboxContent();
  }

  function prevPhoto() {
    currentIndex = (currentIndex - 1 + photos.length) % photos.length;
    updateLightboxContent();
  }

  // Eventos de los Botones Físicos
  btnNext?.addEventListener("click", nextPhoto);
  btnPrev?.addEventListener("click", prevPhoto);
  btnClose?.addEventListener("click", closeLightbox);

  // Cerrar al hacer clic en el telón de fondo externo del modal
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  // 3. Navegación Accesible por Teclado
  document.addEventListener("keydown", (e) => {
    if (!modal?.open) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextPhoto();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevPhoto();
    } else if (e.key === "Escape") {
      closeLightbox();
    }
  });

  // 4. Soporte Táctil en Móviles (Swipe Gesturing)
  let touchStartX = 0;
  let touchEndX = 0;

  modal?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal?.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const deltaX = touchEndX - touchStartX;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) nextPhoto();
      else prevPhoto();
    }
  }

  /**
   * 5. Control de Navegación y Menú Móvil
   */
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav?.classList.toggle("open");
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Inicialización del Proyecto
  renderCollage();

  /**
   * 6. Sistema de Animación y Desplazamiento en Scroll (Modern Web Guidance / IntersectionObserver)
   * Detecta cuándo el usuario hace scroll hacia cada fotografía o bloque de texto y activa
   * su transición hacia la posición final de forma orgánica sin polyfills ni dependencias.
   */
  const revealElements = document.querySelectorAll(".scroll-reveal, .about-grid");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target); /* Se desconecta tras revelar para preservar rendimiento y estabilidad */
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    
    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback inmediato para entornos antiguos
    revealElements.forEach(el => el.classList.add("is-revealed"));
  }
});
