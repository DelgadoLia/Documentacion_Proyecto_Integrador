document.addEventListener("DOMContentLoaded", () => {

    const documento = document.querySelector(".python-doc");

    if (!documento) return;

    // Eliminar encabezados vacíos provenientes de Word.
    documento.querySelectorAll("h1, h2, h3").forEach(titulo => {
        if (!titulo.textContent.trim()) {
            titulo.remove();
        }
    });

    // Eliminar el índice original de Word.
    const indiceWord = documento.querySelector(".TOC-Heading");

    if (indiceWord) {
        let siguiente = indiceWord.nextElementSibling;

        while (siguiente && siguiente.tagName === "P" &&
               siguiente.children.length === 1 &&
               siguiente.firstElementChild.matches('a[href^="#"]')) {
            const temporal = siguiente.nextElementSibling;
            siguiente.remove();
            siguiente = temporal;
        }

        indiceWord.remove();
    }

    const elementos = Array.from(documento.children);

    const titulos = elementos.filter(elemento =>
        elemento.tagName === "H1"
    );

    const nivel = titulos.length ? "H1" : "H2";

    const secciones = [];
    const introduccion = document.createElement("section");

    introduccion.className = "doc-intro";

    let actual = introduccion;
    let contador = 0;

    // Separar el documento en tarjetas.
    elementos.forEach(elemento => {

        if (elemento.tagName === nivel) {

            contador++;

            actual = document.createElement("section");
            actual.className = "doc-section";

            const nombre = elemento.textContent.trim();

            if (!elemento.id) {
                elemento.id = "apartado-" + contador;
            }

            const numero = document.createElement("span");
            numero.className = "doc-number";
            numero.textContent = String(contador).padStart(2, "0");

            elemento.prepend(numero);

            secciones.push({
                nombre: nombre,
                id: elemento.id,
                numero: contador,
                tarjeta: actual
            });
        }

        actual.appendChild(elemento);
    });

    // Mostrar la introducción.
    if (introduccion.children.length) {
        documento.appendChild(introduccion);
    }

    // Crear el nuevo índice interactivo.
    if (secciones.length > 1) {

        const indice = document.createElement("nav");
        indice.className = "doc-index";

        const titulo = document.createElement("h2");
        titulo.textContent = "Contenido del apartado";

        const cuadricula = document.createElement("div");
        cuadricula.className = "doc-index-grid";

        secciones.forEach(seccion => {

            const enlace = document.createElement("a");
            enlace.href = "#" + seccion.id;

            const numero = document.createElement("span");
            numero.textContent =
                String(seccion.numero).padStart(2, "0");

            enlace.appendChild(numero);
            enlace.appendChild(
                document.createTextNode(seccion.nombre)
            );

            cuadricula.appendChild(enlace);
        });

        indice.append(titulo, cuadricula);
        documento.appendChild(indice);
    }

    secciones.forEach(seccion => {
        documento.appendChild(seccion.tarjeta);
    });

    // Permitir desplazamiento horizontal en tablas.
    documento.querySelectorAll("table").forEach(tabla => {

        const contenedor = document.createElement("div");
        contenedor.className = "doc-table";

        tabla.before(contenedor);
        contenedor.appendChild(tabla);
    });

    // Detectar párrafos con comandos de terminal.
    documento.querySelectorAll("p").forEach(parrafo => {

        const texto = parrafo.innerText.trim();

        const esComando =
            /^(sudo |cd |python |python3 |pip |docker |git |curl |curl\.exe |pytest |source |systemctl |PYTHONPATH=)/.test(texto);

        if (esComando && !parrafo.querySelector("img, a")) {

            const bloque = document.createElement("pre");
            bloque.textContent = texto;

            parrafo.replaceWith(bloque);
        }
    });

    // Dar apariencia de terminal a los bloques de código.
    documento.querySelectorAll("pre").forEach(codigo => {

        const terminal = document.createElement("div");
        terminal.className = "doc-terminal";

        const barra = document.createElement("div");
        barra.className = "doc-terminal-bar";
        barra.innerHTML =
            "<i></i><i></i><i></i><span>Clue-me-in · Código</span>";

        codigo.before(terminal);
        terminal.append(barra, codigo);
    });

});

// Resúmenes visuales de la documentación.
document.addEventListener("DOMContentLoaded", () => {
    const doc = document.querySelector(".python-doc");
    if (!doc) return;
    const pagina = location.pathname.split("/").pop();
    const panel = document.createElement("section");
    panel.className = "doc-summary";
    function tarjetas(titulo, datos, nota = "") {
        panel.innerHTML += `<h2>${titulo}</h2><div class="doc-metrics">${datos.map(([valor, etiqueta]) => `<div><strong>${valor}</strong><span>${etiqueta}</span></div>`).join("")}</div>${nota ? `<p class="doc-summary-note">${nota}</p>` : ""}`;
    }
    if (pagina === "python-datos-sinteticos.html") {
        tarjetas("Datos sintéticos", [["100,049", "Registros ficticios"], ["14", "Archivos CSV"], ["12,000", "Productos"], ["6,000", "Usuarios"]]);
        const datos = [["Producto_Color",24000],["Producto_Talla",24000],["Outfit_Producto",16000],["Producto",12000],["Outfit",8000],["Usuario",6000],["Otros",10049]];
        panel.innerHTML += `<h3>Distribución de registros</h3>${datos.map(([nombre,n]) => `<div class="doc-chart-row"><div><span>${nombre}</span><strong>${n.toLocaleString("en-US")}</strong></div><div class="doc-track"><div style="width:${n/24000*100}%"></div></div></div>`).join("")}`;
    } else if (pagina === "python-integracion.html") {
        tarjetas("Pruebas y cobertura", [["1,663","Pruebas reportadas"],["94.81%","Cobertura reportada"],["60%","Mínimo solicitado"]], "Resultados de una ejecución previa; no constituyen una medición nueva.");
        panel.innerHTML += `<div class="doc-track" aria-label="Cobertura 94.81 por ciento"><div style="width:94.81%"></div></div>`;
    } else if (pagina === "presupuesto.html") {
        tarjetas("Resumen de la estimación", [["272","PF sin ajustar"],["337.28","PF ajustados"],["$337,280 MXN","Desarrollo estimado"],["$37.95 USD","Hub por mes"]], "Estimaciones de planeación, no costos reales totales del proyecto.");
    } else if (pagina === "python-organizacion.html" || pagina === "python-azure.html") {
        panel.innerHTML = `<h2>Arquitectura simplificada</h2><div class="doc-flow"><div>Flutter<small>Interfaz de usuario</small></div><span>↓</span><div>Nginx + HTTPS<small>Proxy inverso en Azure</small></div><span>↓</span><div>FastAPI · Python<small>Backend en Docker</small></div><span>↓</span><div class="doc-flow-branches"><div>PostgreSQL<small>Datos distribuidos</small></div><div>MongoDB<small>Análisis de datos</small></div></div></div><p class="doc-summary-note">Esquema lógico; no representa todos los nodos ni las reglas de acceso de la VPN.</p>`;
    } else if (pagina === "python-entorno.html") {
        tarjetas("Tecnologías del proyecto", [["Python","Backend"],["Flutter","Aplicación"],["Docker","Contenedores"],["GitHub","Control de versiones"],["PostgreSQL","Base relacional"],["MongoDB","Analítica"]]);
    }
    if (panel.children.length) doc.prepend(panel);
});

