/* CBO InfoSolutions - animaciones GSAP (ScrollTrigger) */
export function initAnimations(gsap, ScrollTrigger) {
  // --- Menú móvil ---
  var mb = document.getElementById("menu-btn");
  var mm2 = document.getElementById("mobile-menu");
  if (mb && mm2) {
    mb.addEventListener("click", function () {
      mm2.classList.toggle("hidden");
      mm2.classList.toggle("flex");
    });
  }

  if (!gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  var mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", function () {
    var main = document.querySelector("main");
    if (!main) return;
    var sections = main.querySelectorAll(":scope > section");
    var hero = sections[0] && sections[0].classList.contains('bg-gradient-to-b');
    var first = hero ? sections[0] : null;

    /* Header: entra desde arriba */
    gsap.from("header", { y: -40, opacity: 0, duration: 0.7, ease: "power3.out" });

    /* Hero / primera sección: entrada escalonada */
    if (first) {
      var heroItems = first.querySelectorAll(
        ".lg\\:col-span-7 > *, :scope > div > span, :scope > div > h1, :scope > div > p"
      );
      if (!heroItems.length) heroItems = first.querySelectorAll("h1, p");
      gsap.from(heroItems, {
        y: 32, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.12, delay: 0.15,
        clearProps: "transform,opacity"
      });

      /* Bloque de código: aparece y sus líneas se "escriben" */
      var pre = first.querySelector("pre");
      if (pre) {
        gsap.from(pre.closest(".rounded-xl"), {
          x: 48, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.4, clearProps: "transform,opacity"
        });
        var lines = pre.innerHTML.split("\n");
        pre.innerHTML = lines.map(function (l) { return '<span class="cl" style="display:block">' + l + "</span>"; }).join("");
        gsap.from(pre.querySelectorAll(".cl"), {
          opacity: 0, x: -10, duration: 0.35, stagger: 0.18, delay: 0.9, ease: "power2.out"
        });
      }
    }

    /* Secciones siguientes: títulos y tarjetas aparecen al hacer scroll */
    for (var i = hero ? 1 : 0; i < sections.length; i++) {
      var sec = sections[i];
      var heads = sec.querySelectorAll("h1, h2, h2 + p, .font-label-technical.text-secondary");
      if (heads.length) {
        gsap.from(heads, {
          y: 24, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: sec, start: "top 80%", once: true }
        });
      }
    }

    var cards = main.querySelectorAll(
      (hero ? "section:not(:first-child) " : "section ") + ".bg-surface-container, " + (hero ? "section:not(:first-child) " : "section ") + ".bg-surface-container-low, " + (hero ? "section:not(:first-child) " : "section ") + "article"
    );
    ScrollTrigger.batch(cards, {
      start: "top 88%",
      once: true,
      onEnter: function (batch) {
        gsap.fromTo(batch, { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, ease: "power3.out", stagger: 0.12, overwrite: true, clearProps: "transform"
        });
      }
    });
    gsap.set(cards, { opacity: 0 });

    /* Números del proceso (01, 02...) con conteo */
    document.querySelectorAll(".font-label-technical.text-headline-md.text-secondary").forEach(function (el) {
      var n = parseInt(el.textContent, 10);
      if (isNaN(n)) return;
      var o = { v: 0 };
      gsap.to(o, {
        v: n, duration: 0.9, ease: "power1.out",
        onUpdate: function () { el.textContent = "0" + Math.max(1, Math.round(o.v)); },
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });

    /* Botones: pequeño efecto al pasar el cursor */
    document.querySelectorAll("a.bg-primary-container, button.bg-primary-container").forEach(function (b) {
      b.addEventListener("mouseenter", function () { gsap.to(b, { y: -3, duration: 0.2 }); });
      b.addEventListener("mouseleave", function () { gsap.to(b, { y: 0, duration: 0.2 }); });
    });

    /* Header con fondo más sólido al bajar */
    ScrollTrigger.create({
      start: 40,
      onUpdate: function (self) {
        gsap.to("header", { backgroundColor: self.scroll() > 40 ? "rgba(11,19,38,0.97)" : "rgba(11,19,38,0.85)", duration: 0.2 });
      }
    });
  });
}
