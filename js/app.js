/* ============================================================
   app.js — wiring: render, camera, hotspots, panels, the game.
   ============================================================ */
(function () {
  'use strict';

  var C = window.CONTENT;
  var svg = document.getElementById('scene');
  var cam = document.getElementById('cam');
  var panel = document.getElementById('panel');
  var scrim = document.getElementById('scrim');
  var intro = document.getElementById('intro');
  var bubble = document.getElementById('bubble');
  var counterEl = document.getElementById('counter');
  var heartsEl = document.getElementById('hearts');

  /* things you can find — the cat counts */
  var COLLECTIBLES = ['projects', 'skills', 'experience', 'education', 'about',
                      'achievements', 'contact', 'secret'];

  var state = {
    night: false,
    found: [],
    open: null,
    cam: { s: 1, tx: 0, ty: 0 }
  };

  /* base viewBox — the room is authored to fit inside this */
  var VB = { x: -1120, y: -740, w: 2460, h: 1900 };
  var CX = VB.x + VB.w / 2, CY = VB.y + VB.h / 2;

  /* ---------------------------------------------------------
     render
     --------------------------------------------------------- */
  function render() {
    svg.setAttribute('viewBox', VB.x + ' ' + VB.y + ' ' + VB.w + ' ' + VB.h);
    cam.innerHTML = window.ROOM.build(state.night);
    state.found.forEach(function (id) {
      var el = cam.querySelector('[data-hot="' + id + '"]');
      if (el) el.classList.add('found');
    });
    paintOverlay();
    applyCam();
  }

  /* Labels and found-badges live in their own layer, drawn after all the
     furniture, so nothing can ever cover them. */
  function paintOverlay() {
    var layer = document.getElementById('overlay');
    if (!layer) return;
    var s = '';
    state.found.forEach(function (id) {
      if (id === hovered) return;
      var el = cam.querySelector('[data-hot="' + id + '"]');
      if (el && el.dataset.mx) s += window.ROOM.marker('pin', el.dataset.mx, el.dataset.my);
    });
    if (hovered) {
      var h = cam.querySelector('[data-hot="' + hovered + '"]');
      if (h && h.dataset.label) {
        s += window.ROOM.marker('tag', h.dataset.mx, h.dataset.my, h.dataset.label);
      }
    }
    layer.innerHTML = s;
  }

  var hovered = null;
  function setHover(id) {
    if (hovered === id) return;
    hovered = id;
    paintOverlay();
  }
  ['pointerover', 'focusin'].forEach(function (ev) {
    svg.addEventListener(ev, function (e) {
      var h = e.target.closest && e.target.closest('.hot');
      setHover(h ? h.dataset.hot : null);
    });
  });
  ['pointerout', 'focusout'].forEach(function (ev) {
    svg.addEventListener(ev, function (e) {
      var h = e.target.closest && e.target.closest('.hot');
      var to = e.relatedTarget;
      if (h && (!to || !to.closest || !to.closest('.hot'))) setHover(null);
    });
  });

  function applyCam() {
    var c = state.cam;
    cam.setAttribute('transform',
      'translate(' + CX + ',' + CY + ') translate(' + c.tx + ',' + c.ty + ') ' +
      'scale(' + c.s + ') translate(' + (-CX) + ',' + (-CY) + ')');
  }

  /* px -> user units, accounting for the meet-fit */
  function pxScale() {
    var r = svg.getBoundingClientRect();
    return Math.min(r.width / VB.w, r.height / VB.h) || 1;
  }

  /* On a tall, narrow screen the meet-fit leaves the room stranded in a
     letterbox. Zoom in so it fills roughly 3/4 of the height and let the
     visitor drag around it instead. Stops once they touch the zoom. */
  var userZoomed = false;
  function autoFit() {
    if (userZoomed) return;
    var r = svg.getBoundingClientRect();
    var k = pxScale();
    var s = (0.72 * r.height) / (VB.h * k);
    state.cam.s = Math.max(1, Math.min(2.2, s));
    state.cam.tx = 0; state.cam.ty = 0;
    applyCam();
  }
  window.addEventListener('resize', autoFit);

  /* ---------------------------------------------------------
     camera: drag to pan, wheel / pinch to zoom
     --------------------------------------------------------- */
  var pointers = new Map();
  var dragFrom = null, pinchFrom = null, moved = 0;

  function clampCam() {
    var c = state.cam;
    c.s = Math.max(0.75, Math.min(2.8, c.s));
    var lim = 620 * c.s;
    c.tx = Math.max(-lim, Math.min(lim, c.tx));
    c.ty = Math.max(-lim, Math.min(lim, c.ty));
  }

  svg.addEventListener('pointerdown', function (e) {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = 0;
    if (pointers.size === 1) {
      dragFrom = { x: e.clientX, y: e.clientY, tx: state.cam.tx, ty: state.cam.ty };
    } else if (pointers.size === 2) {
      var p = Array.from(pointers.values());
      pinchFrom = { d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), s: state.cam.s };
      dragFrom = null;
    }
  });

  svg.addEventListener('pointermove', function (e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pinchFrom && pointers.size === 2) {
      var p = Array.from(pointers.values());
      var d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      state.cam.s = pinchFrom.s * (d / pinchFrom.d);
      clampCam(); applyCam();
      return;
    }
    if (dragFrom) {
      var k = pxScale();
      var dx = e.clientX - dragFrom.x, dy = e.clientY - dragFrom.y;
      moved = Math.max(moved, Math.abs(dx) + Math.abs(dy));
      if (moved > 6) {
        svg.classList.add('dragging');
        state.cam.tx = dragFrom.tx + dx / k;
        state.cam.ty = dragFrom.ty + dy / k;
        clampCam(); applyCam();
      }
    }
  });

  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchFrom = null;
    if (pointers.size === 0) { dragFrom = null; svg.classList.remove('dragging'); }
  }
  svg.addEventListener('pointerup', endPointer);
  svg.addEventListener('pointercancel', endPointer);
  svg.addEventListener('pointerleave', endPointer);

  svg.addEventListener('wheel', function (e) {
    e.preventDefault();
    userZoomed = true;
    state.cam.s *= e.deltaY < 0 ? 1.12 : 1 / 1.12;
    clampCam(); applyCam();
  }, { passive: false });

  document.getElementById('zoom-in').onclick = function () {
    userZoomed = true; state.cam.s *= 1.2; clampCam(); applyCam();
  };
  document.getElementById('zoom-out').onclick = function () {
    userZoomed = true; state.cam.s /= 1.2; clampCam(); applyCam();
  };
  document.getElementById('zoom-reset').onclick = function () {
    userZoomed = false; autoFit();
  };

  /* ---------------------------------------------------------
     hotspots
     --------------------------------------------------------- */
  svg.addEventListener('click', function (e) {
    if (moved > 6) return;                    // that was a drag, not a click
    var h = e.target.closest('.hot');
    if (h) activate(h.dataset.hot, h);
  });

  svg.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var h = e.target.closest('.hot');
    if (!h) return;
    e.preventDefault();
    activate(h.dataset.hot, h);
  });

  function activate(id, el) {
    if (id === 'window') { toggleNight(); return; }
    markFound(id);
    if (id === 'secret') { meow(el); return; }
    openPanel(id);
  }

  /* ---------------------------------------------------------
     the game: finding things
     --------------------------------------------------------- */
  function markFound(id) {
    if (state.found.indexOf(id) > -1) return;
    state.found.push(id);
    var el = cam.querySelector('[data-hot="' + id + '"]');
    if (el) el.classList.add('found');
    paintOverlay();
    updateCounter();
    if (state.found.length === COLLECTIBLES.length) setTimeout(finale, 900);
  }

  function updateCounter() {
    counterEl.textContent = state.found.length + ' / ' + COLLECTIBLES.length;
    heartsEl.innerHTML = COLLECTIBLES.map(function (id) {
      return '<span class="h' + (state.found.indexOf(id) > -1 ? ' on' : '') +
        '" title="' + id + '">&#9829;</span>';
    }).join('');
  }

  function finale() {
    confetti();
    var f = C.finale || {};
    var t = document.getElementById('toast');
    t.innerHTML = '<strong>' + esc(f.title || 'You found everything') + '</strong>' +
      '<span>' + esc(f.text || '') + '</span>';
    t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 7000);
  }

  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var wrap = document.getElementById('confetti');
    var cols = ['#FF9DC4', '#FFE49F', '#A8EAD7', '#CFB8F3', '#FFC5AB'];
    for (var i = 0; i < 44; i++) {
      var s = document.createElement('span');
      s.textContent = i % 3 ? '♥' : '✦';
      s.style.left = Math.random() * 100 + '%';
      s.style.color = cols[i % cols.length];
      s.style.fontSize = (14 + Math.random() * 22) + 'px';
      s.style.animationDelay = (Math.random() * 0.8) + 's';
      s.style.animationDuration = (2.4 + Math.random() * 2) + 's';
      wrap.appendChild(s);
    }
    setTimeout(function () { wrap.innerHTML = ''; }, 5200);
  }

  /* ---------------------------------------------------------
     the cat
     --------------------------------------------------------- */
  var meowIdx = 0;
  function meow(el) {
    var lines = (C.secret && C.secret.meows) || ['mrrp'];
    var art = el.querySelector('.catgrp') || el;
    var r = art.getBoundingClientRect();
    bubble.textContent = lines[meowIdx % lines.length];
    meowIdx++;
    bubble.classList.add('show');
    bubble.style.left = (r.left + r.width / 2) + 'px';
    bubble.style.top = (r.top - 14) + 'px';
    clearTimeout(meow.t);
    meow.t = setTimeout(function () { bubble.classList.remove('show'); }, 3400);
  }

  /* ---------------------------------------------------------
     day / night
     --------------------------------------------------------- */
  function paintTheme() {
    document.body.classList.toggle('night', state.night);
    document.getElementById('tod').textContent = state.night ? '☾ night' : '☀ day';
  }

  function toggleNight() {
    state.night = !state.night;
    try { localStorage.setItem('room-theme', state.night ? 'night' : 'day'); } catch (e) {}
    paintTheme();
    render();
  }
  document.getElementById('tod').onclick = toggleNight;

  /* first visit follows the OS; after that we remember the choice.
     ?night=1 forces it, which is handy for sharing a link. */
  (function initTheme() {
    var forced = new URLSearchParams(location.search).get('night');
    var saved = null;
    try { saved = localStorage.getItem('room-theme'); } catch (e) {}
    if (forced !== null) state.night = forced === '1';
    else if (saved) state.night = saved === 'night';
    paintTheme();
  })();

  /* ---------------------------------------------------------
     panel
     --------------------------------------------------------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(function (b) {
      switch (b.type) {

        case 'lead':
          return '<p class="lead">' + esc(b.text) + '</p>';

        case 'text':
          return '<p>' + esc(b.text) + '</p>';

        case 'list':
          return (b.label ? '<h3>' + esc(b.label) + '</h3>' : '') +
            '<ul class="hlist">' + b.items.map(function (i) {
              return '<li>' + esc(i) + '</li>';
            }).join('') + '</ul>';

        case 'tags':
          return '<h3>' + esc(b.label || '') + '</h3><div class="tags">' +
            b.items.map(function (i) {
              return '<span class="chip">' + esc(i) + '</span>';
            }).join('') + '</div>';

        case 'links':
          return '<div class="links">' + b.items.map(function (i) {
            return '<a class="linkrow" href="' + esc(i.url) + '"' +
              (/^https?:/.test(i.url) ? ' target="_blank" rel="noopener"' : '') + '>' +
              '<span class="lk">' + esc(i.label) + '</span>' +
              '<span class="lh">' + esc(i.hint || '') + '</span>' +
              '<span class="la">&rarr;</span></a>';
          }).join('') + '</div>';

        case 'timeline':
          return '<ol class="tl">' + b.items.map(function (i) {
            /* notes may be one string or a list of bullets */
            var notes = '';
            if (Array.isArray(i.notes)) {
              notes = '<ul class="hlist tight">' + i.notes.map(function (n) {
                return '<li>' + esc(n) + '</li>';
              }).join('') + '</ul>';
            } else if (i.notes) {
              notes = '<p>' + esc(i.notes) + '</p>';
            }
            return '<li><span class="when">' + esc(i.when) + '</span>' +
              '<h4>' + esc(i.what) + '</h4>' +
              '<div class="where">' + esc(i.where || '') + '</div>' +
              notes + '</li>';
          }).join('') + '</ol>';

        case 'facts':
          return (b.label ? '<h3>' + esc(b.label) + '</h3>' : '') +
            '<div class="facts">' + b.items.map(function (f) {
            var sw = f.color
              ? '<span class="swatch" style="background:' + esc(f.color) + '"></span>'
              : '';
            return '<div class="fact"><span class="fico">' + esc(f.icon || '') +
              '</span><span class="flab">' + esc(f.label) + '</span>' +
              '<span class="fval">' + sw + esc(f.value) + '</span></div>';
          }).join('') + '</div>';

        case 'playlist':
          return (b.label ? '<h3>' + esc(b.label) + '</h3>' : '') +
            '<div class="playlist">' + b.items.map(function (t) {
              var inner =
                '<span class="pbtn"><span class="ico-play"></span></span>' +
                '<span class="tmeta"><b>' + esc(t.title) + '</b>' +
                '<i>' + esc(t.artist || '') + '</i></span>' +
                '<span class="eq"><i></i><i></i><i></i></span>' +
                '<span class="tout">&#8599;</span>';

              /* A track with audio is a button we handle ourselves. Everything
                 else is a real link, so it survives sandboxed iframes where
                 window.open is blocked — and middle-click still works. */
              if (t.preview) {
                return '<button type="button" class="track" data-src="' +
                  esc(t.preview) + '" aria-label="Play ' + esc(t.title) + '">' +
                  inner + '</button>';
              }
              var href = t.url || ('https://www.youtube.com/results?search_query=' +
                encodeURIComponent((t.title + ' ' + (t.artist || '')).trim()));
              return '<a class="track linkonly" href="' + esc(href) +
                '" target="_blank" rel="noopener">' + inner + '</a>';
            }).join('') + '</div>';

        case 'cards':
          return '<div class="cards">' + b.items.map(function (p) {
            return '<article class="card"><h4>' + esc(p.name) + '</h4>' +
              '<p>' + esc(p.blurb) + '</p>' +
              '<div class="tags">' + (p.tags || []).map(function (t) {
                return '<span class="chip sm">' + esc(t) + '</span>';
              }).join('') + '</div>' +
              '<div class="cardlinks">' + (p.links || []).map(function (l) {
                return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
                  esc(l.label) + ' &rarr;</a>';
              }).join('') + '</div></article>';
          }).join('') + '</div>';

        default:
          return '';
      }
    }).join('');
  }

  /* ---------------------------------------------------------
     the little music player in "About me"

     A track with a `preview` file plays inline; one without just
     opens its link. Only one thing is ever audible.
     --------------------------------------------------------- */
  var audio = null, playingEl = null;

  function stopTrack() {
    if (audio) { audio.pause(); audio.currentTime = 0; }
    if (playingEl) playingEl.classList.remove('playing');
    playingEl = null;
  }

  function onTrackClick(e) {
    /* link rows navigate on their own; we only drive the audio ones */
    var row = e.target.closest('.track[data-src]');
    if (!row) return;
    if (playingEl === row) { stopTrack(); return; }

    stopTrack();
    if (!audio) {
      audio = new Audio();
      audio.addEventListener('ended', stopTrack);
      audio.addEventListener('error', function () {
        if (playingEl) playingEl.classList.add('missing');
        stopTrack();
      });
    }
    audio.src = row.dataset.src;
    playingEl = row;
    row.classList.add('playing');
    audio.play().catch(function () { stopTrack(); });
  }

  function openPanel(id) {
    var d = C[id];
    if (!d) return;
    state.open = id;
    panel.innerHTML =
      '<button class="close" id="panel-close" aria-label="Close">&times;</button>' +
      '<header><span class="pico">' + (d.icon || '') + '</span>' +
      '<h2>' + esc(d.title) + '</h2>' +
      '<p class="psub">' + esc(d.sub || '') + '</p></header>' +
      '<div class="pbody">' + renderBlocks(d.body) + '</div>';
    panel.classList.add('open');
    scrim.classList.add('on');
    document.getElementById('panel-close').onclick = closePanel;
    var pl = panel.querySelector('.playlist');
    if (pl) pl.addEventListener('click', onTrackClick);
    panel.setAttribute('aria-hidden', 'false');
    panel.scrollTop = 0;
    setTimeout(function () { panel.querySelector('.close').focus(); }, 60);
  }

  function closePanel() {
    stopTrack();
    panel.classList.remove('open');
    scrim.classList.remove('on');
    panel.setAttribute('aria-hidden', 'true');
    state.open = null;
  }
  scrim.onclick = closePanel;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closePanel(); bubble.classList.remove('show'); }
    if (e.key === 'r' && !state.open) {
      var u = C.me && C.me.resumeUrl;
      if (u) window.open(u, '_blank', 'noopener');
    }
  });

  /* ---------------------------------------------------------
     top bar quick nav (the escape hatch for anyone in a hurry)
     --------------------------------------------------------- */
  var NAV = [
    ['projects', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience'],
    ['education', 'Education'], ['about', 'About'], ['achievements', 'Awards'],
    ['contact', 'Contact']
  ];
  document.getElementById('nav').innerHTML = NAV.map(function (n) {
    return '<button data-go="' + n[0] + '">' + n[1] + '</button>';
  }).join('');
  document.getElementById('nav').addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (!b) return;
    markFound(b.dataset.go);
    openPanel(b.dataset.go);
  });

  /* ---------------------------------------------------------
     boot
     --------------------------------------------------------- */
  document.getElementById('who').textContent = (C.me && C.me.name) || 'me';
  document.getElementById('tagline').textContent = (C.me && C.me.tagline) || '';
  var rl = document.getElementById('resume-link');
  rl.href = (C.me && C.me.resumeUrl) || '#';

  function enterRoom() {
    intro.classList.add('gone');
    setTimeout(function () { intro.style.display = 'none'; }, 500);
  }
  document.getElementById('enter').onclick = enterRoom;

  /* deep links: #in skips the intro, #projects (etc.) opens a section
     directly — handy for putting "here is my work" in a message. */
  var hash = location.hash.replace('#', '');
  if (hash) {
    intro.classList.add('gone');
    intro.style.display = 'none';
    if (C[hash] && hash !== 'secret') { markFound(hash); openPanel(hash); }
  }

  updateCounter();
  render();
  autoFit();
})();
