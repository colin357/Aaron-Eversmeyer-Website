(() => {
  "use strict";

  /* ---------- Header + mobile menu ---------- */
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const label = document.querySelector("[data-nav-label]");
  const nav = document.getElementById("site-nav");

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setNav = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    label.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
  window.matchMedia("(min-width: 960px)").addEventListener("change", () => setNav(false));

  /* ---------- Sentence calculator ---------- */
  const calc = document.querySelector("[data-calc]");
  if (calc) {
    const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
    const num = (name) => {
      const v = parseFloat(String(calc.elements[name].value).replace(/[^0-9.]/g, ""));
      return Number.isFinite(v) ? v : 0;
    };
    const out = (key, val) => { calc.querySelector(`[data-out="${key}"]`).textContent = usd.format(val); };

    // Inline inputs size to their content so the sentence reads naturally.
    const meter = document.createElement("span");
    meter.setAttribute("aria-hidden", "true");
    meter.style.cssText = "position:absolute;visibility:hidden;white-space:pre;left:-9999px;top:0";
    document.body.appendChild(meter);
    const fit = (input) => {
      const cs = getComputedStyle(input);
      for (const k of ["fontFamily", "fontSize", "fontWeight", "fontStyle", "fontStretch", "fontFeatureSettings", "fontVariationSettings"]) meter.style[k] = cs[k];
      meter.style.letterSpacing = cs.letterSpacing;
      meter.style.fontVariantNumeric = cs.fontVariantNumeric;
      meter.textContent = input.value || "0";
      input.style.width = `${Math.ceil(meter.getBoundingClientRect().width) + 2}px`;
    };
    document.fonts && document.fonts.ready.then(() => calc.querySelectorAll("input").forEach(fit));
    calc.querySelectorAll("input").forEach(fit);

    const update = () => {
      const price = num("price");
      const down = Math.min(num("down"), 100);
      const r = num("rate") / 100 / 12;
      const n = num("term") * 12;
      const loan = Math.max(price * (1 - down / 100), 0);
      const pi = loan === 0 ? 0 : r === 0 ? loan / n : (loan * r) / (1 - Math.pow(1 + r, -n));
      const tax = num("tax") / 12;
      const ins = num("ins") / 12;
      out("pi", pi); out("loan", loan); out("total", pi + tax + ins);
    };

    calc.querySelectorAll('input[name="price"], input[name="tax"], input[name="ins"]').forEach((input) => {
      input.addEventListener("blur", () => {
        const v = parseFloat(input.value.replace(/[^0-9.]/g, ""));
        input.value = Number.isFinite(v) ? Math.round(v).toLocaleString("en-US") : "0";
        fit(input);
      });
    });
    calc.addEventListener("input", (e) => { if (e.target.matches("input")) fit(e.target); update(); });
    calc.addEventListener("change", update);
    calc.addEventListener("submit", (e) => e.preventDefault());
    // Clicking the underlined area focuses its field.
    calc.querySelectorAll(".inline").forEach((el) => el.addEventListener("click", () => el.querySelector("input, select").focus()));
    update();
  }

  /* ---------- Quote form ----------
     No backend yet: opens the visitor's email app with the details filled in.
     Replace with a CRM or form endpoint before launch. */
  const form = document.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const d = new FormData(form);
      const subject = `Website inquiry: ${d.get("goal")} - ${d.get("first")} ${d.get("last")}`;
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
      status.textContent = "Your email app should open with everything filled in. Hit send and we'll take it from there.";
    });
  }

  /* ---------- Google reviews badge ----------
     Slides in shortly after load; dismissal is remembered for this browser. */
  const badge = document.querySelector("[data-g-badge]");
  if (badge) {
    let dismissed = false;
    try { dismissed = localStorage.getItem("gBadgeDismissed") === "1"; } catch (_) {}
    if (!dismissed) {
      badge.hidden = false;
      setTimeout(() => badge.classList.add("is-in"), 1200);
      badge.querySelector("[data-g-close]").addEventListener("click", () => {
        badge.classList.remove("is-in");
        setTimeout(() => { badge.hidden = true; }, 300);
        try { localStorage.setItem("gBadgeDismissed", "1"); } catch (_) {}
      });
    }
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
