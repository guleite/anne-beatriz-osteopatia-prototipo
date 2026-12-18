/* Anne Beatriz · protótipo */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };
  const WA = '5561995155912';

  /* ---------- load + reveal ---------- */
  window.addEventListener('load', () => document.body.classList.add('is-loaded'));
  setTimeout(() => document.body.classList.add('is-loaded'), 900);

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal, .reveal-img').forEach((n, i) => {
    const sib = n.parentElement ? [...n.parentElement.children].filter((c) => c.classList.contains('reveal')) : [];
    const idx = sib.indexOf(n);
    if (idx > 0) n.style.transitionDelay = Math.min(idx * 0.08, 0.4) + 's';
    io.observe(n);
  });

  /* ---------- contadores ---------- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const n = e.target, to = +n.dataset.count, dec = +(n.dataset.dec || 0);
      const t0 = performance.now(), dur = 1600;
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1), v = to * (1 - Math.pow(1 - p, 3));
        n.textContent = v.toFixed(dec).replace('.', ',');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(n);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((n) => countIO.observe(n));

  /* ---------- nav ---------- */
  const nav = $('.nav'), bar = $('.progress span');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (!nav.classList.contains('is-open')) nav.classList.toggle('is-hidden', y > 300 && y > lastY);
    lastY = y;
    // parallax galeria
    $$('[data-speed]').forEach((g) => {
      const r = g.getBoundingClientRect();
      const c = r.top + r.height / 2 - innerHeight / 2;
      g.firstElementChild.style.transform = `translateY(${(-c * +g.dataset.speed) - 20}px)`;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('.nav__burger').addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    nav.classList.remove('is-hidden');
    $('.nav__burger').setAttribute('aria-expanded', open);
  });
  $$('.nav__mobile a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('is-open')));
  const secIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      $$('.nav__links a').forEach((a) => a.classList.toggle('is-on', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => secIO.observe(s));

  /* ---------- colunas decorativas (símbolo da marca) ---------- */
  $$('.hero__spine g, .final__spine g').forEach((g) => {
    const isFinal = !!g.closest('.final');
    let y = 4;
    for (let i = 0; i < 14; i++) {
      const w = 16 + i * 1.3, h = 7 + i * 0.55;
      const cx = 20 + Math.sin(i / 2.2) * 5;
      const r = el('rect', { x: cx - w / 2, y, width: w, height: h, rx: h / 2, fill: isFinal ? '#C2A079' : '#A7B28A', 'fill-opacity': isFinal ? 0.9 : 0.75 }, g);
      r.style.opacity = 0;
      r.style.transition = `opacity .6s ${0.6 + i * 0.07}s, transform .8s ${0.6 + i * 0.07}s cubic-bezier(.22,.8,.24,1)`;
      r.style.transform = 'translateY(-8px)';
      y += h + 5;
    }
    const show = () => $$('rect', g).forEach((r) => { r.style.opacity = 1; r.style.transform = 'none'; });
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { show(); o.disconnect(); } }).observe(g.closest('svg'));
  });

  /* ---------- MAPA DA COLUNA ---------- */
  const REG = {
    cervical: {
      n: '01', name: 'Cervical e cabeça', title: 'Pescoço, cabeça e mandíbula',
      text: 'Enxaqueca e dor de cabeça nem sempre começam na cabeça. A osteopatia investiga a mandíbula, a região cervical, o sono, o estresse e a postura, fatores que podem influenciar a frequência e a intensidade das crises.',
      queixas: ['Torcicolo', 'Cefaleia tensional', 'Enxaqueca', 'Tensão nos ombros'],
      liga: [['ATM', 'mandíbula'], ['Sono', 'e recuperação'], ['Estresse', 'e emoções'], ['Postura', 'tensão muscular']]
    },
    toracica: {
      n: '02', name: 'Torácica e ombros', title: 'Meio das costas e ombros',
      text: 'O ombro é a articulação mais livre do corpo, e isso tem um preço. Quando a dor não melhora, a causa pode estar em outro lugar: um fígado sobrecarregado, por exemplo, pode gerar tensões e compensações que aparecem no ombro.',
      queixas: ['Dor no ombro', 'Manguito rotador', 'Dor entre as escápulas', 'Rigidez'],
      liga: [['Fígado', 'tensões no ombro'], ['Diafragma', 'respiração'], ['Costelas', 'caixa torácica'], ['Cervical', 'pescoço']]
    },
    lombar: {
      n: '03', name: 'Lombar', title: 'A parte baixa das costas',
      text: 'O diafragma tem conexão com a região lombar, e um padrão respiratório ineficiente pode gerar tensão ali. Ficar muito tempo sentado também pesa. Por isso a avaliação vai além do ponto onde dói.',
      queixas: ['Dor lombar', 'Hérnia de disco', 'Rigidez ao acordar', 'Dor ao ficar sentado'],
      liga: [['Diafragma', 'respiração'], ['Quadril', 'mobilidade'], ['Rotina', 'tempo sentado'], ['Sacro', 'base da coluna']]
    },
    sacro: {
      n: '04', name: 'Sacro e pelve', title: 'A base de tudo',
      text: 'O sacro, na base da coluna, é essencial para a estabilidade do corpo. Alterações aqui podem se refletir em dores que descem pela perna, no quadril e até no joelho.',
      queixas: ['Dor ciática', 'Dor no quadril', 'Cólicas', 'Instabilidade'],
      liga: [['Quadril', 'e pelve'], ['Joelho', 'compensações'], ['Nervo ciático', 'trajeto da dor'], ['Digestão', 'órgãos da pelve']]
    }
  };

  const svg = $('.spine');
  if (svg) {
    svg.setAttribute('viewBox', '0 0 520 640');
    const gB = $('.spine__bones', svg), gL = $('.spine__links', svg), gN = $('.spine__nodes', svg);
    // curva em S (vista lateral): pontos de controle (y, x)
    const P = [[24, 268], [80, 252], [130, 262], [230, 290], [330, 268], [400, 244], [470, 252], [530, 278], [610, 292]];
    const xAt = (y) => {
      let i = 0;
      while (i < P.length - 2 && y > P[i + 1][0]) i++;
      const [y0, x0] = P[i], [y1, x1] = P[i + 1];
      const t = Math.max(0, Math.min(1, (y - y0) / (y1 - y0)));
      const s = t * t * (3 - 2 * t);
      return x0 + (x1 - x0) * s;
    };
    const ang = (y) => Math.atan2(xAt(y + 4) - xAt(y - 4), 8) * -180 / Math.PI;

    // cordão
    let d = '';
    for (let y = 24; y <= 600; y += 6) d += (y === 24 ? 'M' : 'L') + (xAt(y) + 30).toFixed(1) + ' ' + y;
    el('path', { d, class: 'spine__cord' }, gB);

    const plan = [['cervical', 7, 13, 34], ['toracica', 12, 17, 42], ['lombar', 5, 23, 52]];
    const centers = {};
    let y = 30;
    plan.forEach(([reg, count, h, w]) => {
      const g = el('g', { class: 'vb', 'data-region': reg, tabindex: 0, role: 'button', 'aria-label': REG[reg].name }, gB);
      const y0 = y;
      for (let i = 0; i < count; i++) {
        const cy = y + h / 2, cx = xAt(cy), a = ang(cy);
        const v = el('g', { transform: `rotate(${a.toFixed(2)} ${cx.toFixed(1)} ${cy.toFixed(1)})` }, g);
        el('rect', { x: cx - w / 2, y, width: w, height: h, rx: h * 0.42 }, v);
        el('path', { d: `M${cx + w / 2 - 2} ${y + 3} L${cx + w / 2 + 16} ${y + h * 0.75} L${cx + w / 2 - 2} ${y + h - 2}Z` }, v);
        if (i < count - 1 || reg !== 'lombar') el('rect', { class: 'disc', x: cx - w / 2 + 4, y: y + h + 0.6, width: w - 8, height: 2.8, rx: 1.4, transform: `rotate(${a.toFixed(2)} ${cx.toFixed(1)} ${cy.toFixed(1)})` }, gB);
        y += h + 4;
      }
      centers[reg] = { x: xAt((y0 + y) / 2), y: (y0 + y) / 2, top: y0, bot: y };
    });
    // sacro
    const gs = el('g', { class: 'vb', 'data-region': 'sacro', tabindex: 0, role: 'button', 'aria-label': REG.sacro.name }, gB);
    const sy = y + 2, sx = xAt(sy + 40);
    el('path', { d: `M${sx - 30} ${sy} Q${sx} ${sy - 6} ${sx + 32} ${sy + 2} L${sx + 26} ${sy + 50} Q${sx + 14} ${sy + 82} ${sx + 2} ${sy + 92} Q${sx - 8} ${sy + 70} ${sx - 22} ${sy + 46} Z` }, gs);
    [18, 36, 54].forEach((o) => el('path', { d: `M${sx - 14 + o / 8} ${sy + o} h${26 - o / 4}`, style: 'fill:none;stroke-dasharray:2 4' }, gs));
    centers.sacro = { x: sx, y: sy + 44, top: sy, bot: sy + 92 };

    const panel = $('.map__panel');
    const setRegion = (reg) => {
      const R = REG[reg], c = centers[reg];
      $$('.vb', svg).forEach((v) => v.classList.toggle('is-on', v.dataset.region === reg));
      $$('.map__tabs button').forEach((b) => { b.classList.toggle('is-on', b.dataset.region === reg); b.setAttribute('aria-selected', b.dataset.region === reg); });
      // painel
      panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
      $('[data-k=kicker]', panel).textContent = `${R.n} · ${R.name}`;
      $('[data-k=title]', panel).textContent = R.title;
      $('[data-k=text]', panel).textContent = R.text;
      $('[data-k=queixas]', panel).innerHTML = R.queixas.map((q) => `<li>${q}</li>`).join('');
      $('[data-k=liga]', panel).innerHTML = R.liga.map((l) => `<li>${l[0]}</li>`).join('');
      panel.querySelector('[data-from-map]').dataset.region = R.name;
      // ligações
      gL.innerHTML = ''; gN.innerHTML = '';
      const ys = [c.y - 110, c.y + 40, c.y - 60, c.y + 100].map((v) => Math.max(84, Math.min(600, v)));
      [[0, 1], [2, 3]].forEach(([a, b]) => { if (ys[b] - ys[a] < 90) ys[b] = ys[a] + 90; if (ys[b] > 600) { ys[b] = 600; ys[a] = Math.min(ys[a], 510); } });
      R.liga.forEach((l, i) => {
        const left = i < 2, nx = left ? 34 : 376, ny = ys[i];
        const sx2 = c.x + (left ? -24 : 34), sy2 = c.y;
        const p = el('path', { class: 'link', d: `M${sx2} ${sy2} C${sx2 + (left ? -90 : 90)} ${sy2} ${nx + (left ? 90 : -90)} ${ny} ${nx} ${ny}` }, gL);
        const len = p.getTotalLength();
        p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
        p.style.transition = `stroke-dashoffset .9s ${i * 0.12}s cubic-bezier(.22,.8,.24,1)`;
        requestAnimationFrame(() => requestAnimationFrame(() => { p.style.strokeDashoffset = 0; }));
        el('circle', { cx: sx2, cy: sy2, r: 4, fill: '#C2A079' }, gL);
        const g = el('g', { class: 'node' }, gN);
        g.style.opacity = 0; g.style.transition = `opacity .5s ${0.5 + i * 0.12}s`;
        el('circle', { cx: nx, cy: ny, r: 11 }, g);
        el('circle', { class: 'dot', cx: nx, cy: ny, r: 4.5 }, g);
        const t = el('text', { x: nx + 18, y: ny + 1 }, g); t.textContent = l[0];
        const s = el('text', { class: 'sub', x: nx + 18, y: ny + 20 }, g); s.textContent = l[1];
        requestAnimationFrame(() => requestAnimationFrame(() => { g.style.opacity = 1; }));
      });
    };
    $$('.vb', svg).forEach((v) => {
      v.addEventListener('click', () => setRegion(v.dataset.region));
      v.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRegion(v.dataset.region); } });
    });
    $$('.map__tabs button').forEach((b) => b.addEventListener('click', () => setRegion(b.dataset.region)));
    // anima a primeira vez quando entra na tela
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { setRegion('cervical'); o.disconnect(); } }, { threshold: 0.3 }).observe(svg);
  }

  /* ---------- OSTEOPATIA (accordion + imagens) ---------- */
  $$('.acc__item').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.pane;
    $$('.acc__item').forEach((x) => x.classList.toggle('is-on', x === b));
    $$('.osteo__img').forEach((f) => f.classList.toggle('is-on', f.dataset.pane === k));
  }));

  /* ---------- JORNADA ---------- */
  const STEPS = [
    ['Escuta e avaliação do corpo inteiro', 'Antes de qualquer técnica, eu escuto a história da sua dor. A avaliação olha para o corpo todo, porque o exame nem sempre explica o que você sente.', ['Sua história', 'Avaliação global']],
    ['Primeiro, aliviar a dor', 'Na crise, o objetivo é diminuir a dor e fazer você voltar às suas atividades, com técnicas manuais e recursos com respaldo científico.', ['Terapia manual', 'Osteopatia']],
    ['Um plano feito para você', 'Montamos juntos um plano para evitar que a dor volte. Você sai da consulta com exercícios simples para casa, e a gente ajusta nas sessões seguintes.', ['Exercícios para casa', 'Ajustes a cada sessão']],
    ['Fortalecer e reeducar o movimento', 'Com a mobilidade de volta, o pilates terapêutico fortalece e reeduca o movimento. Musculatura forte protege as articulações no dia a dia.', ['Pilates terapêutico', 'Força']],
    ['Autonomia para viver com leveza', 'O objetivo é você entender o seu corpo e se movimentar sem medo. Em média, de 3 a 10 sessões para resultados significativos.', ['3 a 10 sessões', 'Prevenção']]
  ];
  const range = $('.journey__range');
  if (range) {
    const stage = $('.journey__stage'), dots = $$('.journey__dots li'), fill = $('.journey__fill');
    const setStep = (i) => {
      const s = STEPS[i];
      dots.forEach((d, k) => { d.classList.toggle('is-on', k === i); d.classList.toggle('is-done', k < i); });
      fill.style.width = `calc((100% - 24px) * ${i / 4})`;
      stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
      $('.journey__num', stage).textContent = String(i + 1).padStart(2, '0');
      $('.journey__title', stage).textContent = s[0];
      $('.journey__text', stage).textContent = s[1];
      $('.journey__tags', stage).innerHTML = s[2].map((t) => `<li>${t}</li>`).join('');
    };
    range.addEventListener('input', () => setStep(+range.value));
    $('.journey__track').addEventListener('click', (e) => {
      if (e.target === range) return;
      const r = range.getBoundingClientRect();
      range.value = Math.round(((e.clientX - r.left) / r.width) * 4); setStep(+range.value);
    });
    setStep(0);
  }

  /* ---------- MITOS ---------- */
  $$('.flip').forEach((f) => f.addEventListener('click', () => f.classList.toggle('is-flipped')));

  /* ---------- PILATES ---------- */
  const EQ = [
    ['Reformer', 'O mais versátil do estúdio. Molas e um carrinho deslizante permitem ajustar a carga para cada fase do tratamento.', 'Controle e alinhamento'],
    ['Cadillac', 'Uma mesa com estrutura e molas que oferece apoio e resistência. Indicado para trabalhar estabilidade e força.', 'Estabilidade e força'],
    ['Chair', 'Compacta e desafiadora. Exercícios sentado, em pé ou apoiado, com molas que pedem controle do corpo todo.', 'Força e equilíbrio'],
    ['Barrel', 'A curvatura do barril acompanha a coluna e convida o corpo a alongar e se mover com segurança.', 'Mobilidade da coluna']
  ];
  const eqBtns = $$('.eq__btn'), eqImgs = $$('.eq__img');
  let eqCur = 0, eqTimer;
  const setEq = (i) => {
    if (i === eqCur) return;
    eqImgs.forEach((f) => f.classList.remove('is-out'));
    eqImgs[eqCur].classList.add('is-out'); eqImgs[eqCur].classList.remove('is-on');
    eqImgs[i].classList.add('is-on');
    eqBtns.forEach((b, k) => { b.classList.toggle('is-on', k === i); b.setAttribute('aria-selected', k === i); });
    const info = $('.eq__info'); info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
    $('.eq__name').textContent = EQ[i][0]; $('.eq__desc').textContent = EQ[i][1]; $('.eq__focus').textContent = EQ[i][2];
    $('.eq__count b').textContent = String(i + 1).padStart(2, '0');
    eqCur = i;
  };
  eqBtns.forEach((b) => b.addEventListener('click', () => { clearInterval(eqTimer); setEq(+b.dataset.eq); }));
  const pil = $('.pilates');
  if (pil) new IntersectionObserver((en) => {
    clearInterval(eqTimer);
    if (en[0].isIntersecting) eqTimer = setInterval(() => setEq((eqCur + 1) % 4), 4200);
  }, { threshold: 0.4 }).observe(pil);

  /* ---------- AVALIAÇÕES ---------- */
  const qs = $$('.q'); let qi = 0, qTimer;
  const setQ = (i) => {
    qi = (i + qs.length) % qs.length;
    qs.forEach((q, k) => q.classList.toggle('is-on', k === qi));
    $('.quotes__count b').textContent = qi + 1;
  };
  $$('.qbtn').forEach((b) => b.addEventListener('click', () => { clearInterval(qTimer); setQ(qi + +b.dataset.dir); }));
  qTimer = setInterval(() => setQ(qi + 1), 6500);

  /* ---------- LOCAIS ---------- */
  const iframe = $('.where__map iframe');
  $$('.place').forEach((p) => p.addEventListener('click', () => {
    $$('.place').forEach((x) => x.classList.toggle('is-on', x === p));
    iframe.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(p.dataset.map) + '&z=16&output=embed';
  }));

  /* ---------- FORMULÁRIO DE PRÉ-ATENDIMENTO ---------- */
  const modal = $('#form'), form = $('.steps', modal);
  const steps = $$('.step', form), total = 6;
  const next = $('[data-next]', form), back = $('[data-back]', form), navBar = $('.steps__nav', form);
  let cur = 1, lastFocus = null;

  const valid = (n) => {
    const s = steps[n - 1];
    if (n === 1 || n === 3) return !!$('input:checked', s);
    if (n === 2) return $$('input:checked', s).length > 0;
    if (n === 5) return !!$('input[name=local]:checked', s);
    return true;
  };
  const show = (n, dir = 1) => {
    cur = n;
    steps.forEach((s) => s.classList.remove('is-on', 'is-back'));
    const s = steps[n - 1];
    s.classList.add('is-on'); if (dir < 0) s.classList.add('is-back');
    const done = n > total;
    $('.modal__bar span', modal).style.width = (done ? 100 : (n / total) * 100) + '%';
    $('.modal__step', modal).innerHTML = done ? '<b>Pronto</b>' : `<b>${n}</b> de ${total}`;
    navBar.style.display = done ? 'none' : '';
    back.style.visibility = n > 1 && !done ? 'visible' : 'hidden';
    next.textContent = n === total ? 'Concluir' : 'Continuar';
    next.disabled = !valid(n);
    $('.field__err', form).hidden = true;
  };
  const open = (btn) => {
    lastFocus = btn;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    // vindo do mapa: pré-seleciona região
    if (btn && btn.dataset.region) {
      const map = { 'Cervical e cabeça': ['Cabeça ou ATM', 'Pescoço'], 'Torácica e ombros': ['Ombro', 'Meio das costas'], 'Lombar': ['Lombar'], 'Sacro e pelve': ['Quadril ou ciático'] };
      const vals = map[btn.dataset.region] || [];
      $$('input[name=regiao]', form).forEach((i) => { i.checked = vals.includes(i.value); });
      const dor = $('input[name=motivo][value="Tratar uma dor"]', form);
      if (dor && !$('input[name=motivo]:checked', form)) dor.checked = true;
    }
    show(cur > total ? 1 : cur);
    setTimeout(() => (steps[cur - 1].querySelector('input') || next).focus({ preventScroll: true }), 350);
  };
  const close = () => {
    modal.hidden = true; document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };
  $$('[data-form]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); nav.classList.remove('is-open'); open(b); }));
  $$('[data-close]', modal).forEach((b) => b.addEventListener('click', close));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });

  form.addEventListener('change', (e) => {
    // "Não sinto dor" é exclusivo
    if (e.target.name === 'regiao') {
      const none = e.target.value === 'Não sinto dor';
      $$('input[name=regiao]', form).forEach((i) => { if (i !== e.target && e.target.checked && (none || i.value === 'Não sinto dor')) i.checked = false; });
    }
    next.disabled = !valid(cur);
    // avança sozinho em perguntas de escolha única
    if (e.target.type === 'radio' && (cur === 1 || cur === 3)) setTimeout(() => { if (valid(cur)) show(cur + 1); }, 380);
  });

  const scale = $('input[name=intensidade]', form), out = $('.scale__out', form);
  const lbl = (v) => v === 0 ? 'Não atrapalha' : v <= 3 ? 'Atrapalha pouco' : v <= 6 ? 'Atrapalha bastante' : v <= 8 ? 'Atrapalha muito' : 'Está difícil seguir a rotina';
  scale.addEventListener('input', () => { $('b', out).textContent = scale.value; $('span', out).textContent = lbl(+scale.value); });

  const tel = $('input[name=tel]', form);
  tel.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, '').slice(0, 11);
    if (d.length > 6) d = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    else if (d.length > 2) d = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    tel.value = d;
  });

  back.addEventListener('click', () => show(cur - 1, -1));
  next.addEventListener('click', () => {
    if (cur < total) { if (valid(cur)) show(cur + 1); return; }
    const nome = $('input[name=nome]', form).value.trim();
    if (!nome || tel.value.replace(/\D/g, '').length < 10) { $('.field__err', form).hidden = false; return; }
    const fd = new FormData(form);
    const regioes = fd.getAll('regiao').join(', ');
    const msg = [
      `Olá, Anne! Sou ${nome} e fiz o pré-atendimento pelo site.`,
      `• Motivo: ${fd.get('motivo')}`,
      `• Onde sinto: ${regioes}`,
      `• Há quanto tempo: ${fd.get('tempo')}`,
      `• Quanto atrapalha (0 a 10): ${fd.get('intensidade')}`,
      `• Local: ${fd.get('local')}${fd.get('periodo') ? ' · ' + fd.get('periodo') : ''}`,
      `• WhatsApp: ${tel.value}`,
      'Gostaria de agendar uma avaliação.'
    ].join('\n');
    $('.btn--wa', form).href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    $('.done__name', form).textContent = nome.split(' ')[0];
    show(total + 1);
  });
  $('[data-restart]', form).addEventListener('click', () => {
    form.reset();
    $('b', out).textContent = '5'; $('span', out).textContent = lbl(5);
    show(1, -1);
  });
})();
