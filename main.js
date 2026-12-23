// Lista de proyectos del portafolio.
// Edita, agrega o quita objetos aquí. Los proyectos se muestran solos en la página.
// Para la imagen, guarda una captura en assets/proyectos/ y pon su ruta en "imagen".
const proyectos = [
  {
    titulo: "DistriNac — Gestión de distribución",
    categoria: "Web",
    anio: "2025",
    descripcion:
      "Plataforma de distribución con catálogo público, carrito y pedidos de clientes. Incluye inventario, logística, flota, finanzas, usuarios con permisos y auditoría de cambios.",
    imagen: "assets/proyectos/distrinac.png",
    tecnologias: ["React", "TypeScript", "Vite", "PHP", "MySQL"],
    resultado:
      "El cliente pide en línea y el pedido entra directo al inventario y a la ruta de entrega.",
    pasos: [
      "El cliente entra al catálogo y hace su pedido.",
      "El sistema descuenta inventario y asigna la ruta.",
      "Finanzas y auditoría registran cada movimiento.",
    ],
    demo: "",
    video: "",
  },
  {
    titulo: "ENLÁZATE — Comercio con QR dinámicos",
    categoria: "Web",
    anio: "2026",
    descripcion:
      "Plataforma para negocios que venden productos físicos y experiencias digitales. Genera tarjetas QR, menús digitales y páginas de negocio, con catálogo, pedidos, control de producción, analítica y gestión del equipo.",
    imagen: "assets/proyectos/enlazate.png",
    tecnologias: ["React", "TypeScript", "Vite", "PHP", "MySQL", "Docker"],
    resultado:
      "El negocio imprime un QR y actualiza su menú, catálogo y páginas sin instalar apps.",
    pasos: [
      "El negocio crea su página y sus tarjetas QR.",
      "El cliente escanea y ve el menú o catálogo.",
      "El pedido llega al equipo y pasa a producción.",
    ],
    demo: "",
    video: "",
  },
  {
    titulo: "SaludClick — Citas médicas",
    categoria: "Web",
    anio: "2024",
    descripcion:
      "Plataforma de citas médicas para pacientes, médicos y secretarias. Permite buscar médicos por especialidad y centro de salud, agendar citas, llevar el historial clínico y emitir recetas digitales, con notificaciones y portal del paciente.",
    imagen: "assets/proyectos/saludclick.png",
    tecnologias: ["Next.js", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    resultado:
      "El paciente agenda en minutos y la secretaría ve la cita al instante.",
    pasos: [
      "El paciente busca por especialidad o centro de salud.",
      "Elige horario y recibe la confirmación.",
      "El médico ve la cita, el historial y emite la receta.",
    ],
    demo: "",
    video: "",
  },
  {
    titulo: "Edda — Gestión farmacéutica",
    categoria: "PWA",
    anio: "2023",
    descripcion:
      "Sistema de gestión farmacéutica. Controla inventario, stock bajo, vencimientos y productos vencidos, ventas, créditos, caja, compras, clientes, cotizaciones, facturación NCF y electrónica, reportes, contabilidad y usuarios con permisos.",
    imagen: "assets/proyectos/edda.png",
    tecnologias: ["PHP", "MySQL", "JavaScript", "Bootstrap", "PWA"],
    resultado:
      "La farmacia controla vencimientos, stock y facturación electrónica en un solo lugar.",
    pasos: [
      "El cajero registra la venta en segundos.",
      "El inventario y la caja se actualizan.",
      "Se emite la factura y el reporte del día.",
    ],
    demo: "",
    video: "",
  },
  {
    titulo: "Leocadio e-CF — Facturación electrónica",
    categoria: "Web",
    anio: "2025",
    descripcion:
      "Sistema de facturación electrónica para República Dominicana. Gestiona comprobantes E31 y E32, borradores con cálculo de ITBIS, clientes, secuencias, certificados digitales y el seguimiento de envíos a la DGII.",
    imagen: "assets/proyectos/leocadio-ecf.png",
    tecnologias: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Docker"],
    resultado:
      "Los comprobantes E31 y E32 se crean, firman y envían a la DGII desde el sistema.",
    pasos: [
      "Se crea el comprobante E31 o E32.",
      "Se calculan ITBIS y totales.",
      "Se firma y se envía a la DGII con seguimiento.",
    ],
    demo: "",
    video: "",
  },
  {
    titulo: "InversorRD — Gestión comercial y facturación",
    categoria: "PWA",
    anio: "2024",
    descripcion:
      "Sistema de gestión comercial y facturación electrónica. Maneja clientes, suplidores, facturas, cobros, cotizaciones, caja, inventario, servicios e instalaciones, gastos, contabilidad, reportes 606 y 607, auditoría y usuarios con permisos. Emite comprobantes electrónicos E31 y E32 para la DGII.",
    imagen: "assets/proyectos/inversor-rd.png",
    tecnologias: ["PHP", "MySQL", "JavaScript", "PWA"],
    resultado:
      "Ventas, inventario, caja y reportes 606 y 607 en un solo panel, con factura electrónica.",
    pasos: [
      "Se registra la venta o la factura.",
      "El sistema controla caja, inventario y servicios.",
      "Se emite el comprobante y el reporte 606 o 607.",
    ],
    demo: "",
    video: "",
  },
];

// Testimonios de clientes. Agrega objetos con { texto, nombre, negocio, resultado }.
// Mientras la lista esté vacía, la sección no se muestra en la página.
const testimonios = [
  {
    texto:
      "Me siento muy feliz por el trabajo realizado con el Ing. Francisco Leocadio. Honestamente fue un trato de primera, cumplió con los tiempos establecidos y siempre está pendiente a las mejoras y ajustes necesarios en el momento en que son necesarios.",
    nombre: "Michael",
    negocio: "Mundo Inversor RD",
    resultado: "Cumplió los tiempos y da soporte.",
  },
  {
    texto:
      "Francisco realmente hizo un trabajo excepcional. No tengo ninguna queja de su trabajo y menos de su persona.",
    nombre: "Edward",
    negocio: "Farmacia EDDA Express",
    resultado: "Trabajo excepcional.",
  },
];

const grid = document.getElementById("proyectos-grid");
const filtros = document.getElementById("filtros");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function crearTarjeta(proyecto) {
  const card = document.createElement("article");
  card.className = "project-card reveal";

  const tags = proyecto.tecnologias
    .map((t) => `<span class="tag">${t}</span>`)
    .join("");

  // Solo se muestra el enlace si el proyecto tiene una demo pública.
  // No hay enlaces al código fuente.
  const enlaces = [
    proyecto.demo
      ? `<a href="${proyecto.demo}" target="_blank" rel="noopener">Ver demo →</a>`
      : "",
    proyecto.video
      ? `<button class="link-btn" type="button" data-video>Ver recorrido en video →</button>`
      : "",
  ].join("");

  const resultado = proyecto.resultado
    ? `<p class="project-result"><span>Resultado</span>${proyecto.resultado}</p>`
    : "";

  card.innerHTML = `
    <button class="project-media" type="button" aria-label="Ampliar imagen de ${proyecto.titulo}">
      <img src="${proyecto.imagen}" alt="Imagen del proyecto ${proyecto.titulo}" loading="lazy">
      <span class="project-category">${proyecto.categoria}</span>
      <span class="project-year">${proyecto.anio}</span>
      <span class="media-hint">Ver recorrido ⤢</span>
    </button>
    <div class="project-body">
      <h3>${proyecto.titulo}</h3>
      ${resultado}
      <p>${proyecto.descripcion}</p>
      <div class="tags">${tags}</div>
      ${enlaces ? `<div class="project-links">${enlaces}</div>` : ""}
    </div>
  `;

  card.querySelector(".project-media").addEventListener("click", () => {
    abrirLightbox(proyecto);
  });

  const botonVideo = card.querySelector("[data-video]");
  if (botonVideo) {
    botonVideo.addEventListener("click", () => abrirLightbox(proyecto));
  }

  return card;
}

function renderProyectos(categoria = "Todos") {
  grid.innerHTML = "";
  const lista =
    categoria === "Todos"
      ? proyectos
      : proyectos.filter((p) => p.categoria === categoria);

  if (lista.length === 0) {
    grid.innerHTML = '<p class="empty-msg">// No hay proyectos en esta categoría.</p>';
    return;
  }

  lista.forEach((p) => grid.appendChild(crearTarjeta(p)));
  observarReveals();
}

function crearFiltros() {
  const categorias = ["Todos", ...new Set(proyectos.map((p) => p.categoria))];

  categorias.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === "Todos" ? " active" : "");
    btn.type = "button";
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      filtros
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProyectos(cat);
    });
    filtros.appendChild(btn);
  });
}

/* Lightbox: recorrido del proyecto (imagen o video) y sus pasos */
const lightboxVideo = document.getElementById("lightbox-video");
const lightboxSteps = document.getElementById("lightbox-steps");

function abrirLightbox(proyecto) {
  const texto = `${proyecto.titulo} — ${proyecto.categoria}, ${proyecto.anio}`;

  if (proyecto.video) {
    lightboxImg.hidden = true;
    lightboxImg.src = "";
    lightboxVideo.hidden = false;
    lightboxVideo.src = proyecto.video;
    lightboxVideo.play().catch(() => {});
  } else {
    lightboxVideo.pause();
    lightboxVideo.hidden = true;
    lightboxVideo.removeAttribute("src");
    lightboxImg.hidden = false;
    lightboxImg.src = proyecto.imagen;
    lightboxImg.alt = texto;
  }

  lightboxCaption.textContent = texto;
  lightboxSteps.innerHTML = (proyecto.pasos || [])
    .map((paso) => `<li>${paso}</li>`)
    .join("");
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function cerrarLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  document.body.style.overflow = "";
}

/* Testimonios: solo se muestran si hay alguno en la lista */
const testimoniosBox = document.getElementById("testimonios");
const testimoniosGrid = document.getElementById("testimonios-grid");

function renderTestimonios() {
  if (!testimonios.length) {
    testimoniosBox.hidden = true;
    return;
  }

  testimoniosBox.hidden = false;
  testimoniosGrid.innerHTML = testimonios
    .map(
      (t) => `
      <figure class="panel testimonial">
        <blockquote>“${t.texto}”</blockquote>
        ${t.resultado ? `<p class="testimonial-resultado"><b>Resultado:</b> ${t.resultado}</p>` : ""}
        <figcaption><b>${t.nombre}</b>${t.negocio ? `<span>${t.negocio}</span>` : ""}</figcaption>
      </figure>
    `
    )
    .join("");
}

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.closest(".lightbox-close")) {
    cerrarLightbox();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) {
    cerrarLightbox();
  }
});

/* Aparición al hacer scroll */
const revealObserver = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        revealObserver.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);

function observarReveals() {
  document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
    if (reduceMotion) {
      el.classList.add("visible");
    } else {
      revealObserver.observe(el);
    }
  });
}

/* Menú móvil */
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const abierto = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(abierto));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

/* Fondo: red de nodos animada */
(function redDeNodos() {
  const canvas = document.getElementById("red");
  const ctx = canvas.getContext("2d");
  let ancho = 0;
  let alto = 0;
  let nodos = [];

  function ajustar() {
    ancho = canvas.width = window.innerWidth;
    alto = canvas.height = window.innerHeight;
    const cantidad = Math.min(80, Math.floor((ancho * alto) / 17000));
    nodos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8,
      color: Math.random() > 0.75 ? "167, 139, 250" : "34, 211, 238",
    }));
  }

  function dibujar(mover) {
    ctx.clearRect(0, 0, ancho, alto);
    const distMax = 130;

    for (let i = 0; i < nodos.length; i++) {
      const a = nodos[i];
      if (mover) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > ancho) a.vx *= -1;
        if (a.y < 0 || a.y > alto) a.vy *= -1;
      }

      for (let j = i + 1; j < nodos.length; j++) {
        const b = nodos[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < distMax) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${0.16 * (1 - dist / distMax)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = `rgba(${a.color}, 0.75)`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function animar() {
    dibujar(true);
    requestAnimationFrame(animar);
  }

  ajustar();
  window.addEventListener("resize", () => {
    ajustar();
    if (reduceMotion) dibujar(false);
  });

  if (reduceMotion) {
    dibujar(false);
  } else {
    animar();
  }
})();

// Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();

crearFiltros();
renderProyectos();
renderTestimonios();
observarReveals();
