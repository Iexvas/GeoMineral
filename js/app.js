/**
 * TerraCode — App Initializer with Splash Animation
 */

document.addEventListener("DOMContentLoaded", () => {
  const splash = document.getElementById("splash-screen");

  if (splash && typeof anime !== "undefined") {
    // ── TIMELINE: TerraCode Splash ──────────────────────────────
    anime.timeline({ easing: "easeOutExpo" })

      // 1. Logo entra con escala y opacidad
      .add({
        targets: ".splash-logo",
        opacity: [0, 1],
        scale: [0.6, 1],
        duration: 900,
        easing: "easeOutBack(1.4)"
      })

      // 2. Mostrar el contenedor de texto (wrapper)
      .add({
        targets: ".splash-text-group",
        opacity: [0, 1],
        translateY: [12, 0],
        duration: 400,
        easing: "easeOutQuad"
      }, "-=300")

      // 3. Letras de CodeMine una por una
      .add({
        targets: ".splash-letter",
        opacity: [0, 1],
        translateY: ["0.8em", 0],
        duration: 600,
        delay: anime.stagger(60),
        easing: "easeOutCubic"
      }, "-=250")

      // 4. Subtítulo
      .add({
        targets: ".splash-subtitle",
        opacity: [0, 1],
        translateY: [8, 0],
        duration: 500,
      }, "-=200")

      // 4. Barra de progreso aparece
      .add({
        targets: ".splash-progress",
        opacity: [0, 1],
        duration: 300,
      }, "-=200")

      // 5. Barra se llena
      .add({
        targets: ".splash-progress-bar",
        width: ["0%", "100%"],
        duration: 1100,
        easing: "easeInOutSine"
      })

      // 6. Todo desaparece elegantemente
      .add({
        targets: "#splash-screen",
        opacity: [1, 0],
        duration: 500,
        easing: "easeInQuad",
        complete: () => {
          splash.style.display = "none";

          // Header entra desde arriba
          anime({
            targets: "#main-header",
            opacity: [0, 1],
            translateY: [-20, 0],
            duration: 500,
            easing: "easeOutCubic"
          });

          // Contenido principal entra con fade suave
          anime({
            targets: "#main-content",
            opacity: [0, 1],
            duration: 600,
            delay: 100,
            easing: "easeOutQuad"
          });

          // Inicializar catálogo DESPUÉS del splash
          if (typeof MineralCatalog !== "undefined") {
            new MineralCatalog();
          }
        }
      });

    // Pulso sutil del logo en header (después de que aparezca)
    setTimeout(() => {
      anime({
        targets: ".brand-icon",
        scale: [1, 1.08, 1],
        duration: 2500,
        loop: true,
        easing: "easeInOutSine"
      });
    }, 3500);

  } else {
    // Fallback sin animación
    const header = document.getElementById("main-header");
    const main   = document.getElementById("main-content");
    if (header) { header.style.opacity = 1; header.style.transform = "none"; }
    if (main)   { main.style.opacity = 1; }
    if (splash) { splash.style.display = "none"; }
    if (typeof MineralCatalog !== "undefined") new MineralCatalog();
  }

  // ── Atajo Ctrl+K / Cmd+K para enfocar búsqueda ─────────────
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      const input = document.getElementById("search-input");
      if (input) { input.focus(); input.select(); }
    }
  });
});