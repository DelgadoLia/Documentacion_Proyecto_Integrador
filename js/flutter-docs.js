// Interacciones de la documentación de Flutter.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

    // Aparecer al hacer scroll.
    const observador = new IntersectionObserver(entradas => {
        entradas.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add("visible");
                observador.unobserve(e.target);
            }
        });
    }, { threshold: .12 });
    document.querySelectorAll(".rv").forEach(el => observador.observe(el));

    // Pestañas de las galerías (Celular / Computadora / Web).
    document.querySelectorAll(".fl-tabs").forEach(tabs => {
        const grupo = tabs.dataset.grupo;
        tabs.querySelectorAll("button").forEach(b => {
            b.onclick = () => {
                tabs.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
                document.querySelectorAll(`.fl-gal[data-grupo="${grupo}"]`).forEach(g => {
                    g.hidden = g.dataset.tab !== b.dataset.tab;
                });
            };
        });
    });

    // Ampliar capturas en una ventana del sitio.
    document.querySelectorAll(".fl-gal figure, figure.fl-zoomable").forEach(f => {
        f.onclick = () => {
            const img = f.querySelector("img");
            const texto = f.querySelector("figcaption")?.textContent || "Captura";
            const vertical = img.naturalHeight > img.naturalWidth;
            openWindow({
                title: texto.toUpperCase().replace(/\s+/g, "_"),
                html: `<img class="fl-zoom" src="${img.src}" alt="${img.alt}">`,
                btn: "Cerrar",
                width: vertical ? 380 : 900
            });
        };
    });

    // Diagramas con piezas que se pueden elegir.
    document.querySelectorAll(".fl-stage[data-panel]").forEach(stage => {
        const panel = document.getElementById(stage.dataset.panel);
        const tip = stage.querySelector(".fl-tip");
        const botones = document.querySelectorAll(`.fl-btns[data-stage="${stage.id}"] button[data-k]`);

        const elegir = k => {
            stage.classList.add("focus");
            stage.querySelectorAll(".fl-pieza").forEach(p => p.classList.toggle("on", p.dataset.k === k));
            botones.forEach(b => b.classList.toggle("on", b.dataset.k === k));
            const plantilla = document.getElementById("k-" + k);
            if (panel && plantilla) panel.innerHTML = plantilla.innerHTML;
        };

        stage.querySelectorAll(".fl-pieza").forEach(p => {
            p.setAttribute("tabindex", "0");
            p.addEventListener("click", () => elegir(p.dataset.k));
            p.addEventListener("keydown", e => { if (e.key === "Enter") elegir(p.dataset.k); });
            if (tip) {
                p.addEventListener("mousemove", e => {
                    const r = stage.getBoundingClientRect();
                    tip.innerHTML = `<b>${p.dataset.t || ""}</b>${p.dataset.d || ""}`;
                    tip.style.display = "block";
                    tip.style.left = Math.min(e.clientX - r.left + 14, r.width - 265) + "px";
                    tip.style.top = (e.clientY - r.top + 14) + "px";
                });
                p.addEventListener("mouseleave", () => tip.style.display = "none");
            }
        });
        botones.forEach(b => b.onclick = () => elegir(b.dataset.k));
        if (stage.dataset.inicio) elegir(stage.dataset.inicio);
    });
});

// Recorre los pasos de un diagrama uno por uno.
window.flSecuencia = function (svg, pasos, mensaje, ms = 1100) {
    clearTimeout(svg._t);
    svg.querySelectorAll(".fl-paso").forEach(p => p.classList.remove("on", "error"));
    let i = 0;
    const avanzar = () => {
        if (i >= pasos.length) return;
        const [id, texto, error] = pasos[i];
        const paso = svg.querySelector(`[data-paso="${id}"]`);
        if (paso) paso.classList.add("on", ...(error ? ["error"] : []));
        if (mensaje && texto) mensaje.textContent = texto;
        i++;
        svg._t = setTimeout(avanzar, texto ? ms : ms / 3);
    };
    avanzar();
};
