(() => {
  "use strict";

  /* ---------- Header: scrolled state + mobile nav ---------- */
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.getElementById("site-nav");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setNav = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setNav(false));

  /* ---------- Payment calculator ---------- */
  const calc = document.querySelector("[data-calc]");
  if (calc) {
    const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
    const num = (name) => {
      const v = parseFloat(String(calc.elements[name].value).replace(/[^0-9.]/g, ""));
      return Number.isFinite(v) ? v : 0;
    };
    const out = (key, val) => { calc.querySelector(`[data-out="${key}"]`).textContent = usd.format(val); };

    const update = () => {
      const price = num("price");
      const downPct = Math.min(num("down"), 100);
      const rate = num("rate") / 100 / 12;
      const n = num("term") * 12;
      const loan = Math.max(price * (1 - downPct / 100), 0);
      const pi = loan === 0 ? 0 : rate === 0 ? loan / n : (loan * rate) / (1 - Math.pow(1 + rate, -n));
      const tax = num("tax") / 12;
      const ins = num("ins") / 12;
      out("pi", pi); out("tax", tax); out("ins", ins); out("loan", loan);
      out("total", pi + tax + ins);
    };

    // Format whole-dollar fields with thousands separators on blur.
    calc.querySelectorAll('input[name="price"], input[name="tax"], input[name="ins"]').forEach((input) => {
      input.addEventListener("blur", () => {
        const v = parseFloat(input.value.replace(/[^0-9.]/g, ""));
        input.value = Number.isFinite(v) ? Math.round(v).toLocaleString("en-US") : "0";
      });
    });
    calc.addEventListener("input", update);
    calc.addEventListener("change", update);
    calc.addEventListener("submit", (e) => e.preventDefault());
    update();
  }

  /* ---------- Quote form ----------
     No backend yet: opens the visitor's email app with the details filled in.
     Swap for a CRM / form endpoint when available. */
  const form = document.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      const subject = `Rate quote request: ${d.get("goal")} – ${d.get("first")} ${d.get("last")}`;
      const body = [
        `Name: ${d.get("first")} ${d.get("last")}`,
        `Email: ${d.get("email")}`,
        `Phone: ${d.get("phone") || "-"}`,
        `Looking to: ${d.get("goal")}`,
        "",
        d.get("message") || "",
      ].join("\n");
      window.location.href = `mailto:aeversmeyer@fairwaymc.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      let status = form.querySelector(".form-status");
      if (!status) {
        status = document.createElement("p");
        status.className = "form-status";
        status.setAttribute("role", "status");
        form.appendChild(status);
      }
      status.textContent = "Your email app should open with your request. Hit send and we'll be in touch soon.";
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Gentle reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const targets = document.querySelectorAll(".section-head, .path-card, .loan-grid, .step, .calc, .about-media, .about-copy, .team-photo, .team-list, .review, .contact-info, .quote-form");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
})();
