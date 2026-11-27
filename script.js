
const projects = [
  {
    id: "mitte", number: "01", title: "Mitte", type: "E-commerce", year: "2024",
    description: "Web de catálogo y ventas para Panadería y pastelería Mitte: una experiencia de compra serena y estética, con un diseño que refleja la identidad de la marca.",
    tags: ["Web design", "UI design", "CSS animations"], color: "#f3a9c4", accent: "#bddd8b", visual: "image",
    image: "https://images.unsplash.com/photo-1764974457689-5dd20ffaafba?auto=format&fit=crop&w=1400&q=85", alt: "Arquitectura circular rosa sobre un cielo claro"
  },
  {
    id: "vynta", number: "02", title: "Vynta", type: "Punto de venta y gestión de inventario", year: "2026",
    description: "Con base de datos local, evita la dependencia de internet y permite la gestión de productos, ventas y clientes de manera eficiente.",
    tags: ["Product design", "Python", "Design system", "Pyside6"], color: "#b8d890", accent: "#efabc5", visual: "image",
    image: "https://images.unsplash.com/photo-1765917921209-b89b1f7bc181?auto=format&fit=crop&w=1400&q=85", alt: "Teclado y objetos creativos en tonos pastel"
  },
  {
    id: "weggo", number: "03", title: "Weggo", type: "Monitoreo de transporte público", year: "2026",
    description: "Sistema de movilidad con aplicación de escritorio y móvil conectadas, que permite monitorear el movimiento de los colectivos locales y optimizar la experiencia de los usuarios.",
    tags: ["Python", "Django", "Frontend"], color: "#cbb8e7", accent: "#f0b6c8", visual: "image",
    image: "https://images.unsplash.com/photo-1764974457689-5dd20ffaafba?auto=format&fit=crop&w=1400&q=85", alt: "Arquitectura circular rosa sobre un cielo claro"
  }
];

const tabs = document.querySelector("#project-tabs");
const panel = document.querySelector("#project-panel");
let activeProject = 0;

function arrow(diagonal = false) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${diagonal ? "M7 17 17 7M8 7h9v9" : "M5 12h14m-5-5 5 5-5 5"}"/></svg>`;
}

function renderProject(index) {
  activeProject = index;
  const project = projects[index];
  tabs.innerHTML = projects.map((item, i) => `
    <button type="button" role="tab" id="tab-${item.id}" aria-selected="${i === index}" aria-controls="project-panel" class="${i === index ? "active" : ""}" style="${i === index ? `--tab-color:${item.color}` : ""}" data-index="${i}">
      <span>${item.number}</span>${item.title}
    </button>`).join("");

  const visual = project.visual === "image"
    ? `<div class="project-visual image"><img src="${project.image}" alt="${project.alt}" loading="lazy"><span class="visual-label">Proyecto ${project.number}</span></div>`
    : `<div class="project-visual"><div class="app-mockup" aria-label="Vista previa de tienda de plantas"><div class="mock-nav"><b>flora</b><span>shop&nbsp;&nbsp; journal&nbsp;&nbsp; cart</span></div><div class="mock-copy"><small>PLANTAS PARA TU ESPACIO</small><strong>Haz sitio<br>para lo vivo.</strong><span>explorar colección →</span></div><div class="plant"><i></i><i></i><i></i><i></i><i></i><b></b></div></div><span class="visual-label">Proyecto ${project.number}</span></div>`;

  panel.style.setProperty("--project-color", project.color);
  panel.style.setProperty("--project-accent", project.accent);
  panel.setAttribute("aria-labelledby", `tab-${project.id}`);
  panel.innerHTML = `<div class="project-info"><div><div class="project-meta"><span>${project.type}</span><span>${project.year}</span></div><h3>${project.title}</h3><p>${project.description}</p></div><div><div class="tag-list">${project.tags.map(tag => `<span>${tag}</span>`).join("")}</div><button class="case-link" type="button">Ver caso de estudio ${arrow(true)}</button></div></div>${visual}`;
  panel.classList.remove("project-panel");
  void panel.offsetWidth;
  panel.classList.add("project-panel");
}

tabs.addEventListener("click", event => {
  const button = event.target.closest("button[data-index]");
  if (button) renderProject(Number(button.dataset.index));
});
tabs.addEventListener("keydown", event => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const direction = event.key === "ArrowRight" ? 1 : -1;
  const next = (activeProject + direction + projects.length) % projects.length;
  renderProject(next);
  tabs.querySelector(`[data-index="${next}"]`).focus();
});
renderProject(0);

const revealElements = document.querySelectorAll("[data-reveal]");
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealElements.forEach(element => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -55px" });
  revealElements.forEach(element => observer.observe(element));
}
