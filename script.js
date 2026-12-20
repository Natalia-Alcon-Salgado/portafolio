// ===== Pestañas: Tecnología / Eventos y detalles =====
const tabs = document.querySelectorAll(".tab");
const paneles = document.querySelectorAll(".panel");

function mostrarPestana(id, actualizarUrl = true) {
  if (!document.getElementById(id)) id = "tecnologia";

  tabs.forEach((tab) => {
    tab.setAttribute("aria-selected", tab.dataset.target === id ? "true" : "false");
  });
  paneles.forEach((panel) => {
    panel.hidden = panel.id !== id;
  });

  // Cambia los colores de la página
  document.body.dataset.tab = id;

  // Permite compartir un enlace directo: .../portafolio/#eventos
  if (actualizarUrl) history.replaceState(null, "", "#" + id);

  observarElementos();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    mostrarPestana(tab.dataset.target);
    document.querySelector(".tabs-wrap").scrollIntoView({ behavior: "smooth" });
  });
});

// ===== Animación suave al aparecer en pantalla =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

function observarElementos() {
  document
    .querySelectorAll(".panel:not([hidden]) .item, .panel:not([hidden]) .card, .panel:not([hidden]) .skill-grupo, .panel:not([hidden]) .foto, .stat")
    .forEach((el) => {
      if (!el.classList.contains("reveal")) {
        el.classList.add("reveal");
        observer.observe(el);
      }
    });
}

// Al cargar: abre la pestaña que venga en el enlace (#eventos) o Tecnología
const inicial = location.hash.replace("#", "") || "tecnologia";
mostrarPestana(inicial, location.hash !== "");
