/* ============================================
   DATA ENGINE · renderizador de interacción
   ============================================ */
(function () {
  'use strict';
  const dataEl = document.getElementById('de-data');
  if (!dataEl) return;

  let DATA;
  try { DATA = JSON.parse(dataEl.textContent); }
  catch (e) { console.error('JSON inválido en #de-data:', e); return; }

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Animar número ---------- */
  function animateCount(el, target, dur = 1400) {
    const num = parseFloat(target);
    if (isNaN(num)) { el.textContent = target; return; }
    const t0 = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - t0) / dur);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(num * ease);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Observer de reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('de-revealed');
      $$('.de-stat[data-target]', e.target).forEach(n => {
        if (!n.dataset.done) { n.dataset.done = '1'; animateCount(n, n.dataset.target); }
      });
      $$('.de-progress-fill', e.target).forEach(f => { f.style.width = f.dataset.w + '%'; });
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });

  /* ---------- Renderizadores ---------- */
  const R = {
    stats(el) {
      const list = DATA[el.dataset.key] || DATA.stats || [];
      el.innerHTML = `<div class="de-stats">${list.map(s => `
        <div>
          <span class="de-stat" data-target="${s.value}">0</span>
          <small>${s.label}</small>
        </div>`).join('')}</div>`;
      io.observe(el);
    },

    cards(el) {
      const list = DATA[el.dataset.key] || [];
      el.innerHTML = `<div class="grid">${list.map(c => `
        <article class="card de-card de-fade" tabindex="0">
          <h3>${c.title}</h3>
          <p>${c.summary || ''}</p>
          ${c.more ? `<div class="de-more">${c.more}</div>` : ''}
        </article>`).join('')}</div>`;
      $$('.de-card', el).forEach(card => {
        const toggle = () => card.classList.toggle('open');
        card.addEventListener('click', toggle);
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
        });
      });
      $$('.de-fade', el).forEach(n => io.observe(n));
    },

    timeline(el) {
      const list = DATA[el.dataset.key] || DATA.timeline || [];
      el.innerHTML = `<div class="de-timeline">${list.map((t, i) => `
        <div class="de-timeline-item">
          <div class="dot">${i + 1}</div>
          <h4>${t.title}</h4>
          <p>${t.desc}</p>
        </div>`).join('')}</div>`;
      io.observe(el.querySelector('.de-timeline'));
    },

    nodes(el) {
      const list = DATA[el.dataset.key] || DATA.nodes || [];
      el.innerHTML = `<div class="de-nodes">${list.map(n => `
        <div class="de-node ${n.type || ''} de-fade">
          <div class="node-head">
            <h4>${n.name}</h4>
            <span class="badge">${n.role}</span>
          </div>
          <p>${n.desc || ''}</p>
        </div>`).join('')}</div>`;
      $$('.de-fade', el).forEach(n => io.observe(n));
    },

    tabs(el) {
      const list = DATA[el.dataset.key] || DATA.tabs || [];
      el.innerHTML = `
        <div class="de-tabs">${list.map((t, i) => `
          <button class="de-tab ${i === 0 ? 'active' : ''}" data-tab="${i}">${t.label}</button>
        `).join('')}</div>
        ${list.map((t, i) => `
          <div class="de-tab-panel ${i === 0 ? 'active' : ''}" data-panel="${i}">${t.html}</div>
        `).join('')}`;
      $$('.de-tab', el).forEach(tab => {
        tab.addEventListener('click', () => {
          const i = tab.dataset.tab;
          $$('.de-tab', el).forEach(t => t.classList.remove('active'));
          $$('.de-tab-panel', el).forEach(p => p.classList.remove('active'));
          tab.classList.add('active');
          $(`[data-panel="${i}"]`, el).classList.add('active');
        });
      });
    },

    chips(el) {
      const list = DATA[el.dataset.key] || DATA.chips || [];
      el.innerHTML = `<div class="de-chips">${list.map((c, i) => `
        <button class="de-chip ${i === 0 ? 'active' : ''}" data-filter="${c.filter}">${c.label}</button>
      `).join('')}</div>`;
      $$('.de-chip', el).forEach(chip => {
        chip.addEventListener('click', () => {
          $$('.de-chip', el).forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          const f = chip.dataset.filter;
          $$('[data-cat]').forEach(item => {
            item.style.display = (f === 'all' || item.dataset.cat === f) ? '' : 'none';
          });
        });
      });
    },

    progress(el) {
      const list = DATA[el.dataset.key] || DATA.progress || [];
      el.innerHTML = list.map(p => `
        <div class="de-progress">
          <div class="de-progress-label"><span>${p.label}</span><span>${p.value}%</span></div>
          <div class="de-progress-track"><div class="de-progress-fill" data-w="${p.value}"></div></div>
        </div>`).join('');
      io.observe(el);
    },

    steps(el) {
      const list = DATA[el.dataset.key] || DATA.steps || [];
      el.innerHTML = `<ol class="steps">${list.map(s =>
        `<li>${typeof s === 'string' ? s : (s.html || s.text || '')}</li>`
      ).join('')}</ol>`;
      $$('.steps li', el).forEach((li, i) => {
        li.classList.add('de-fade');
        setTimeout(() => li.classList.add('de-revealed'), 100 + i * 100);
      });
    }
  };

  /* ---------- Arranque ---------- */
  $$('[data-render]').forEach(el => {
    const t = el.dataset.render;
    if (R[t]) R[t](el);
  });
})();