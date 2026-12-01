import "./styles.css";

document.documentElement.classList.add("js");

const FONT_CLASSES = [
  "serif-classic",
  "modern-sans",
  "slab-trade",
  "brush-script",
  "bubbly-fun",
  "elegant-editorial",
];

function initSwitcher() {
  const themeSelect = document.querySelector("[data-theme-select]");
  const fontSelect = document.querySelector("[data-font-select]");
  const root = document.documentElement;

  if (themeSelect) {
    const savedTheme = localStorage.getItem("fwk-theme");
    if (savedTheme) {
      root.setAttribute("data-theme", savedTheme);
      themeSelect.value = savedTheme;
    }
    themeSelect.addEventListener("change", () => {
      root.setAttribute("data-theme", themeSelect.value);
      localStorage.setItem("fwk-theme", themeSelect.value);
    });
  }

  if (fontSelect) {
    const savedFont = localStorage.getItem("fwk-font") || "modern-sans";
    root.classList.remove(...FONT_CLASSES);
    root.classList.add(savedFont);
    fontSelect.value = savedFont;
    fontSelect.addEventListener("change", () => {
      root.classList.remove(...FONT_CLASSES);
      root.classList.add(fontSelect.value);
      localStorage.setItem("fwk-font", fontSelect.value);
    });
  }
}

function initNavBar() {
  const nav = document.querySelector("[data-nav-bar]");
  if (!nav) return;
  const toggle = nav.querySelector("[data-nav-toggle]");
  const panel = nav.querySelector("#nav-bar-panel");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
  };

  toggle?.addEventListener("click", () => {
    setOpen(!nav.classList.contains("is-open"));
  });

  panel?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  const onScroll = () => {
    nav.classList.toggle("is-stuck", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -5% 0px" }
  );

  items.forEach((el) => io.observe(el));
}

function loadYoutube(container, id) {
  if (!container || !id || container.dataset.loaded === "true") return;
  container.dataset.loaded = "true";
  const facade = container.querySelector("[data-yt-facade]");
  facade?.remove();
  const iframe = document.createElement("iframe");
  iframe.className = container.classList.contains("hero-video")
    ? "hero-video__frame"
    : "video-embed__frame";
  iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
  iframe.title = "YouTube video";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  container.appendChild(iframe);
}

function initYoutubeFacades() {
  document.querySelectorAll("[data-youtube-id]").forEach((host) => {
    const id = host.getAttribute("data-youtube-id");
    const facade = host.querySelector("[data-yt-facade]");
    if (!facade) return;

    const activate = () => loadYoutube(host, id);

    facade.addEventListener("click", activate);
    facade.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });
  });
}

function initForms() {
  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.classList.add("is-submitted");
      const btn = form.querySelector('button[type="submit"]');
      if (btn && !btn.dataset.originalText) {
        btn.dataset.originalText = btn.textContent || "";
        btn.textContent = "Received (demo)";
        btn.disabled = true;
      }
    });
  });
}

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = year;
  });
}

initSwitcher();
initNavBar();
initReveal();
initYoutubeFacades();
initForms();
initYear();
