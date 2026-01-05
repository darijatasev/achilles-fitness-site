(function () {
  const btn = document.querySelector("[data-menu-btn]");
  const panel = document.querySelector("[data-mobile-panel]");
  if (!btn || !panel) return;

  btn.addEventListener("click", () => {
    const isOpen = panel.getAttribute("data-open") === "true";
    panel.setAttribute("data-open", String(!isOpen));
    panel.style.display = isOpen ? "none" : "block";
    btn.setAttribute("aria-expanded", String(!isOpen));
  });
})();

(function () {
  const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll("nav a[data-nav]").forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.classList.add("active");
  });
})();

(function () {
  const items = document.querySelectorAll("[data-gallery-item]");
  const lightbox = document.querySelector("[data-lightbox]");
  const lightImg = document.querySelector("[data-lightbox-img]");
  const lightTitle = document.querySelector("[data-lightbox-title]");
  const closeBtn = document.querySelector("[data-lightbox-close]");

  if (!items.length || !lightbox || !lightImg || !closeBtn) return;

  function open(src, title) {
    lightImg.src = src;
    lightImg.alt = title || "Снимка от галерията";
    lightTitle.textContent = title || "Галерия";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function close() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    lightImg.src = "";
  }

  items.forEach(item => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const title = item.getAttribute("data-title") || img?.alt || "Снимка";
      open(img.src, title);
    });
  });

  closeBtn.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();

(function () {
  const form = document.querySelector("[data-contact-form]");
  const alertBox = document.querySelector("[data-form-alert]");
  if (!form || !alertBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("#name")?.value.trim();
    const email = form.querySelector("#email")?.value.trim();
    const message = form.querySelector("#message")?.value.trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || name.length < 2) {
      show("Моля, въведи име (поне 2 символа).");
      return;
    }
    if (!emailOk) {
      show("Моля, въведи валиден e-mail адрес.");
      return;
    }
    if (!message || message.length < 10) {
      show("Моля, напиши съобщение (поне 10 символа).");
      return;
    }

    
    show("Благодарим! Формата е валидна и съобщението е подготвено за изпращане.", true);
    form.reset();
  });

  function show(text, success) {
    alertBox.textContent = text;
    alertBox.classList.add("show");
    alertBox.style.borderColor = success ? "#bbf7d0" : "#dbeafe";
    alertBox.style.background = success ? "#f0fdf4" : "#eff6ff";
  }
})();
