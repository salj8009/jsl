(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- top bar + nav ---------- */
  var topbar = $('#topbar');
  var nav = $('#nav');
  var dismissed = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (dismissed) {
      topbar.classList.add('hide');
      nav.classList.add('top');
      return;
    }
    if (y > 40) {
      topbar.classList.add('hide');
      nav.classList.add('top');
    } else {
      topbar.classList.remove('hide');
      nav.classList.remove('top');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  $('#topbarClose').addEventListener('click', function () {
    dismissed = true;
    onScroll();
  });
  onScroll();

  /* ---------- typing console ---------- */
  var tasks = [
    'Diagnostica por qué un punto de red dejó de responder.',
    'Instala y configura Windows 11 en las estaciones de trabajo.',
    'Recupera la información de un disco y deja el equipo operando.',
    'Arma el cableado estructurado de un área nueva.',
    'Deja listo el audio y el wifi para un evento escolar.'
  ];
  var typedEl = $('#typed');
  var nextEl = $('#nextPrompt');
  var ti = 0;
  var ci = 0;
  var deleting = false;
  var typeTimer = null;

  function renderNext() {
    nextEl.textContent = tasks[(ti + 1) % tasks.length];
  }

  function tick() {
    var t = tasks[ti];
    if (!deleting) {
      ci += 1;
      typedEl.textContent = t.slice(0, ci);
      if (ci >= t.length) {
        deleting = true;
        typeTimer = setTimeout(tick, 2600);
        return;
      }
      typeTimer = setTimeout(tick, 38);
    } else {
      ci = Math.max(0, ci - 2);
      typedEl.textContent = t.slice(0, ci);
      if (ci === 0) {
        deleting = false;
        ti = (ti + 1) % tasks.length;
        renderNext();
        typeTimer = setTimeout(tick, 250);
        return;
      }
      typeTimer = setTimeout(tick, 14);
    }
  }

  renderNext();
  typedEl.textContent = '';
  typeTimer = setTimeout(tick, 900);

  /* ---------- rail ---------- */
  var railLabel = $('#railLabel');
  var railText = $('#railText');
  var railPositions = ['0%', '31%', '62%'];
  var railNames = ['Perfil', 'Experiencia', 'Contacto'];
  var sections = [$('#perfil'), $('#experiencia'), $('#contacto')];

  if ('IntersectionObserver' in window) {
    var railIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var i = sections.indexOf(entry.target);
        if (i < 0) return;
        railText.textContent = railNames[i];
        railLabel.style.top = railPositions[i];
      });
    }, { threshold: 0.55 });
    sections.forEach(function (s) { railIO.observe(s); });

    var revIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        revIO.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    $$('.sec').forEach(function (s) { revIO.observe(s); });
  } else {
    $$('.sec').forEach(function (s) { s.classList.add('in'); });
  }

  /* ---------- rail menu ---------- */
  var pop = $('#menuPop');
  $('#railMenu').addEventListener('click', function (e) {
    e.stopPropagation();
    pop.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (!pop.contains(e.target)) pop.classList.remove('open');
  });
  pop.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') pop.classList.remove('open');
  });

  /* ---------- tabs ---------- */
  var track = $('#tabsTrack');
  var tabs = $$('.tab', track);
  var REAL = 8;
  var idx = 0;
  var switching = false;

  function tabWidth() {
    return tabs[0].getBoundingClientRect().width || 1;
  }
  function place(animate) {
    if (!animate) track.style.transition = 'none';
    track.style.transform = 'translateX(' + (-idx * tabWidth()) + 'px)';
    if (!animate) {
      void track.offsetWidth;
      track.style.transition = '';
    }
  }
  function paint() {
    tabs.forEach(function (t) {
      var i = Number(t.dataset.i);
      t.classList.toggle('active', i === idx);
      t.classList.toggle('passed', i < idx);
    });
  }
  function go(n) {
    if (switching) return;
    idx = n;
    paint();
    place(true);
    if (idx >= REAL) {
      switching = true;
      setTimeout(function () {
        idx = 0;
        paint();
        place(false);
        switching = false;
      }, 950);
    }
  }
  setInterval(function () { go(idx + 1); }, 2400);
  window.addEventListener('resize', function () {
    place(false);
  });
  requestAnimationFrame(function () { paint(); place(false); });

  /* ---------- contact channels ---------- */
  var channels = [
    {
      quote: 'Hablemos de tu próximo proyecto.',
      link: 'salj8009@gmail.com',
      tag: '(Clic aquí)',
      href: 'mailto:salj8009@gmail.com',
      ghost: 'Soporte en sitio<br>y remoto.'
    },
    {
      quote: 'Disponible para soporte en sitio y remoto.',
      link: '55 6308 4431',
      tag: '(Llamar)',
      href: 'tel:+525563084431',
      ghost: 'Código abierto<br>en GitHub.'
    },
    {
      quote: 'El código y los proyectos están abiertos.',
      link: 'github.com/salj8009',
      tag: '(Clic aquí)',
      href: 'https://github.com/salj8009',
      ghost: 'Naucalpan,<br>Estado de México.'
    },
    {
      quote: 'Base en Naucalpan, cobertura en sitio y remoto.',
      link: 'Grosellas 31, Lomas de San Mateo',
      tag: '(Ver mapa)',
      href: 'https://www.google.com/maps/search/?api=1&query=Grosellas+31,+Lomas+de+San+Mateo,+53200+Naucalpan',
      ghost: 'Currículum<br>en PDF.'
    },
    {
      quote: 'La trayectoria completa, en PDF.',
      link: 'Descargar CV',
      tag: '(PDF)',
      href: 'CV_Jorge_2026.pdf',
      ghost: 'Hablemos de tu<br>próximo proyecto.'
    }
  ];
  var cIdx = 0;
  var quoteEl = $('#cQuote');
  var linkEl = $('#cLink');
  var linkText = $('#cLinkText');
  var linkTag = linkEl.querySelector('em');
  var numEl = $('#cNum');
  var ghostEl = $('#cGhost');
  var channelLock = false;

  function showChannel(n) {
    if (channelLock) return;
    channelLock = true;
    var pair = [quoteEl, linkEl];
    pair.forEach(function (el) {
      el.style.transition = 'opacity .45s ease, transform .45s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(10px)';
    });
    cIdx = (n + channels.length) % channels.length;
    var c = channels[cIdx];
    setTimeout(function () {
      quoteEl.textContent = c.quote;
      linkEl.href = c.href;
      linkEl.target = c.href.indexOf('http') === 0 ? '_blank' : '';
      linkEl.rel = linkEl.target ? 'noopener' : '';
      linkText.textContent = c.link;
      linkTag.textContent = c.tag;
      numEl.textContent = '0' + (cIdx + 1);
      ghostEl.innerHTML = channels[(cIdx + 1) % channels.length].ghost;
      pair.forEach(function (el) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      channelLock = false;
    }, 450);
  }

  $('#nextC').addEventListener('click', function () { showChannel(cIdx + 1); });
  $('#prevC').addEventListener('click', function () { showChannel(cIdx - 1); });
})();
