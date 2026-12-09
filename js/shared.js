(function () {
  const S = window.SITE;
  const page = location.pathname.split('/').pop() || 'index.html';
  let zTop = 100;

  /* ---------- Sidebar ---------- */
  /* [etiqueta, destino, 1 = link externo/PDF] */
const inicio = ['INICIO', 'index.html'];
const materias = [
  { id: 'general', label: 'GENERAL', items: [
    ['CONTEXTO', 'contexto.html'],
    ['EQUIPO', 'equipo.html'],
    ['PRIMERA ENTREGA', S.docs.entrega1, 1],
    ['SEGUNDA ENTREGA', S.docs.entrega2, 1],
    ['TERCERA ENTREGA', S.docs.entrega3, 1],
    ['ENTREGA FINAL', S.docs.entrega4, 1],
    ['BITÁCORA DE IA', S.docs.bitacora, 1],
    ['CARTA DE ACUERDO', S.docs.carta, 1],
    ['ESTIMACIÓN DE COSTOS', 'presupuesto.html']
  ]},
  { id: 'python', label: 'PYTHON', items: [
    ['ORGANIZACIÓN Y PLANEACIÓN', 'python-organizacion.html'],
    ['ENTORNO DE DESARROLLO', 'python-entorno.html'],
    ['ESTRUCTURA DEL PROYECTO', 'python-estructura.html'],
    ['DATOS SINTÉTICOS', 'python-datos-sinteticos.html'],
    ['LIMPIEZA DE DATOS', 'python-limpieza.html'],
    ['POO', 'python-poo.html'],
    ['PRINCIPIOS SOLID', 'python-solid.html'],
    ['CATÁLOGOS', 'python-catalogos.html'],
    ['ANÁLISIS DE DATOS', 'python-analisis.html'],
    ['LÓGICA DE LAS GRÁFICAS', 'python-graficas.html'],
    ['ALGORITMO DE OUTFITS', 'python-algoritmo.html'],
    ['BASES DE DATOS EN PYTHON', 'python-bases-datos.html'],
    ['API REST', 'python-api.html'],
    ['CORS', 'python-cors.html'],
    ['DESPLIEGUE EN AZURE', 'python-azure.html'],
    ['DOCKER Y AUTOMATIZACIÓN', 'python-docker.html'],
    ['INTEGRACIÓN Y PRUEBAS', 'python-integracion.html']
  ]},
  { id: 'seguridad', label: 'SEGURIDAD', items: [
    ['VM y MODELO DE DEFENSA', 'defensa.html'],
    ['Cubo de McCumber', 'seguridad.html'],
    ['FASE 1', 'fase1.html'],
    ['FASE 2', 'fase2.html'],
    ['FASE 3', 'fase3.html'],
    ['FASE 4', 'fase4.html'],
    ['BRECHA', 'brecha.html'],
    ['FASE 6', 'fase6.html'],
    ['ZAP', 'zap.html'],
    ['RIESGOS CIA', S.docs.riesgos, 1]
  ]},
  { id: 'flutter', label: 'FLUTTER', items: [
    ['LA APP EN FLUTTER', 'flutter-resumen.html'],
    ['ARQUITECTURA Y ESTADO', 'flutter-arquitectura.html'],
    ['PANTALLAS Y NAVEGACIÓN', 'flutter-pantallas.html'],
    ['API Y DATOS LOCALES', 'flutter-datos.html'],
    ['CÁMARA Y PERMISOS', 'flutter-dispositivo.html'],
    ['MULTIPLATAFORMA Y PUBLICACIÓN', 'flutter-publicacion.html']
  ]},
  { id: 'bd', label: 'BD DISTRIBUIDAS', items: [
    ['MODELO DE DATOS', 'modelo.html'],
    ['NODOS', 'nodos.html'],
    ['REQUISITOS E INTEGRIDAD', 'bd-integridad.html'],
    ['REPLICACIÓN Y FALLAS', 'bd-replicacion.html'],
    ['OPERACIÓN Y RESPALDO', 'bd-operacion.html'],
    ['SEGURIDAD DE DATOS', 'bd-seguridad.html'],
    ['ANALÍTICA · MONGODB', 'bd-analitica.html'],
    ['MODELADO', S.docs.modelado, 1],
    ['ENTREGA FINAL BD', S.docs.entregaFinalBD, 1]
  ]}
];
const link = n => '<a href="' + n[1] + '"' +
  (n[2] ? ' target="_blank" rel="noopener" class="ext"' : (n[1] === page ? ' class="on"' : '')) + '>' + n[0] + '</a>';
const navHTML = link(inicio) + materias.map(m => {
  const open = m.items.some(i => !i[2] && i[1] === page);
  return '<div class="mat' + (open ? ' open' : '') + '">' +
    '<button class="mat-h" type="button" aria-expanded="' + open + '">' + m.label + '<i>▾</i></button>' +
    '<div class="sub">' + (m.items.length ? m.items.map(link).join('') : '<span class="soon">PRÓXIMAMENTE</span>') + '</div></div>';
}).join('');
  const gh = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';
    const side = document.getElementById('side');
  if (side) {
    side.innerHTML =
      (document.body.classList.contains('home') ? '' : '<a class="brand" href="index.html">CLUE<span>-</span>ME<span>-</span>IN</a>') +
      '<nav>' + navHTML + '</nav>' +
      '<div class="repos"><div class="row">' +
      '<a class="p" href="' + S.repos.proyecto + '" target="_blank" rel="noopener" title="Repositorio del proyecto">' + gh + '</a>' +
      '<a class="s" href="' + S.repos.sitio + '" target="_blank" rel="noopener" title="Repositorio de este sitio">' + gh + '</a>' +
      '</div><small>PROYECTO · ESTE SITIO</small></div>' +
      '<div class="copy">ALL RIGHTS RESERVED 2026<br>UAA · ISC · 7° SEMESTRE</div>';

    side.querySelectorAll('.mat-h').forEach(h => {
      h.onclick = () => {
        const m = h.parentElement;
        const open = m.classList.toggle('open');
        h.setAttribute('aria-expanded', open);
      };
    });

    const b = document.createElement('button');
    b.className = 'burger'; b.textContent = '☰ MENÚ'; b.setAttribute('aria-label', 'Abrir menú');
    b.onclick = () => side.classList.toggle('open');
    document.body.appendChild(b);
    document.querySelector('main')?.addEventListener('click', () => side.classList.remove('open'));
  }

  /* ---------- Ventanas arrastrables ---------- */
  window.makeDraggable = function (win) {
    const tb = win.querySelector('.tb');
    if (!tb) return;
    tb.addEventListener('pointerdown', e => {
      if (e.target.closest('.x')) return;
      win.style.zIndex = ++zTop;
      const r = win.getBoundingClientRect();
      const fixed = getComputedStyle(win).position === 'fixed';
      const p = !fixed && win.offsetParent ? win.offsetParent.getBoundingClientRect() : { left: 0, top: 0 };
      const ox = e.clientX - r.left, oy = e.clientY - r.top;
      tb.setPointerCapture(e.pointerId);
      const mv = ev => {
        win.style.left = (ev.clientX - ox - p.left) + 'px';
        win.style.top = (ev.clientY - oy - p.top) + 'px';
        win.style.right = 'auto';
      };
      const up = () => { tb.removeEventListener('pointermove', mv); tb.removeEventListener('pointerup', up); };
      tb.addEventListener('pointermove', mv);
      tb.addEventListener('pointerup', up);
    });
    win.addEventListener('pointerdown', () => { win.style.zIndex = ++zTop; });
  };

  window.openWindow = function ({ title, html, btn = 'Entendido', btn2 = '', width = 440 }) {
    const w = document.createElement('div');
    w.className = 'win modal';
    w.style.width = Math.min(width, innerWidth - 24) + 'px';
    w.setAttribute('role', 'dialog');
    w.innerHTML =
      '<div class="tb">' +
        '<span class="dots">' +
          '<span class="dot x" role="button" aria-label="Cerrar" title="Cerrar"></span>' +
          '<span class="dot"></span><span class="dot"></span>' +
        '</span>' +
        '<span class="ttl">' + title + '</span>' +
        '<span class="spark">✦</span>' +
      '</div>' +
      '<div class="bd">' + html + '</div>' +
      '<div class="btns">' +
        '<button class="btn ok" type="button">' + btn + '</button>' +
        (btn2 ? '<button class="btn alt" type="button">' + btn2 + '</button>' : '') +
      '</div>' +
      '<span class="glint g1">✦</span><span class="glint g2">✧</span><span class="glint g3">✦</span>';
    document.body.appendChild(w);
    const n = document.querySelectorAll('.modal').length;
    w.style.left = Math.max(12, (innerWidth - w.offsetWidth) / 2 + (n - 1) * 26) + 'px';
    w.style.top = Math.max(12, innerHeight * 0.12 + (n - 1) * 26) + 'px';
    w.style.zIndex = ++zTop;
    const close = () => w.remove();
    w.querySelector('.x').onclick = close;
    w.querySelector('.ok').onclick = close;
    const alt = w.querySelector('.alt');
    if (alt) alt.onclick = close;
    window.makeDraggable(w);
    return w;
  };
/* ---------- Estrellas de fondo ---------- */
if (
  document.body.classList.contains('home') &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches
) {
  const main = document.querySelector('main');

  if (main) {
    const box = document.createElement('div');
    box.className = 'stars';
    box.setAttribute('aria-hidden', 'true');
    main.prepend(box);

    const rnd = (a, b) => a + Math.random() * (b - a);

    const place = s => {
      const sb = innerWidth > 900
        ? (document.getElementById('side')?.offsetWidth || 0)
        : 0;

      s.style.left = rnd(sb + 15, innerWidth - 50) + 'px';
      s.style.top = rnd(15, innerHeight - 50) + 'px';
      s.style.setProperty('--s', rnd(18, 38) + 'px');
    };

    const total = innerWidth < 900 ? 5 : 9;

    for (let n = 0; n < total; n++) {
      const s = document.createElement('div');

      s.className = 'star';
s.textContent = '✦';

      place(s);

      s.style.animationDuration = rnd(8, 13) + 's';
      s.style.animationDelay = rnd(0, 12) + 's';

      s.addEventListener('animationiteration', () => {
        place(s);
      });

      box.appendChild(s);
    }
  }
}

})();

