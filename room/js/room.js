/* ============================================================
   room.js — builds the whole room as one SVG string.

   Layout note: x runs along the RIGHT wall, z runs along the
   LEFT wall, y is up. See iso.js for the projection.
   ============================================================ */
(function (global) {
  'use strict';

  var I = global.ISO;
  var box = I.box, pt = I.pt, poly = I.poly, at = I.at, sh = I.shade;
  var planeX = I.planeX, planeY = I.planeY, planeZ = I.planeZ;
  var shadow = I.shadow, project = I.project;

  /* ---- room dimensions ------------------------------------ */
  var W = 1200;   // right wall length (along x)
  var D = 1000;   // left wall length  (along z)
  var H = 600;    // wall height

  /* ---- palettes ------------------------------------------- */
  function palette(night) {
    if (!night) {
      return {
        ink: '#6E4A5F',
        wallR: '#FFEDF4', wallRs: '#FFF8FB',
        wallL: '#FFD9E9', wallLs: '#FFE9F2',
        trim: '#FFB6D2', skirt: '#FFF3F8',
        floor: '#F8E0C7', floorLine: '#E3BF9E',
        wood: '#EFC095', woodD: '#D19C6C', woodL: '#FAE0C2',
        pink: '#FF9DC4', pinkD: '#EE7CAA', pinkL: '#FFCBE0',
        mint: '#A8EAD7', mintD: '#6FCDB4',
        lav: '#CFB8F3', lavD: '#A98BD9',
        butter: '#FFE49F', peach: '#FFC5AB',
        cream: '#FFF8EF', white: '#FFFFFF',
        sky1: '#CFEEFF', sky2: '#F0FAFF', sun: '#FFE08A',
        cork: '#E9C89B',
        screen: '#3A2A4D', screenGlow: '#B9F3E4'
      };
    }
    return {
      ink: '#3E2A46',
      wallR: '#5B4573', wallRs: '#6A5083',
      wallL: '#4A3661', wallLs: '#584070',
      trim: '#7C5C96', skirt: '#6B4F86',
      floor: '#6B4E62', floorLine: '#5A4053',
      wood: '#9C7458', woodD: '#7C5A43', woodL: '#B08A6B',
      pink: '#D06A96', pinkD: '#B2537D', pinkL: '#E191B4',
      mint: '#6FB5A3', mintD: '#4E9384',
      lav: '#9C82C9', lavD: '#7C63A8',
      butter: '#E5C176', peach: '#CE9880',
      cream: '#D3C2D2', white: '#E2D3E0',
      sky1: '#20264F', sky2: '#39406E', sun: '#FFF3C4',
      cork: '#A98A63',
      screen: '#221833', screenGlow: '#8FE9D4'
    };
  }

  /* ---- little helpers ------------------------------------- */

  function heartPath(cx, cy, s, fill, stroke) {
    var d = 'M0,7 C-11,-2 -16,-9 -10,-14 C-5,-18 0,-13 0,-9 ' +
      'C0,-13 5,-18 10,-14 C16,-9 11,-2 0,7 Z';
    return '<path d="' + d + '" transform="translate(' + cx + ',' + cy +
      ') scale(' + s + ')" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="3"' : '') + '/>';
  }

  function star(cx, cy, r, fill, rot) {
    var p = [];
    for (var i = 0; i < 10; i++) {
      var a = (Math.PI / 5) * i - Math.PI / 2;
      var rr = i % 2 ? r * 0.44 : r;
      p.push(I.r(cx + Math.cos(a) * rr) + ',' + I.r(cy + Math.sin(a) * rr));
    }
    return '<polygon points="' + p.join(' ') + '" fill="' + fill + '"' +
      (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>';
  }

  /** Wrap art in a clickable, focusable hotspot.
   *
   *  The hover label and the "found" badge are NOT drawn here — they live in
   *  a separate overlay layer that app.js paints last, so a label can never
   *  end up behind a piece of furniture that happens to be drawn later. We
   *  just record where the marker belongs, in screen units. */
  function hot(id, label, anchor, inner) {
    var p = project(anchor[0], anchor[1], anchor[2]);
    return '<g class="hot" data-hot="' + id + '" data-label="' + label + '" ' +
      'data-mx="' + I.r(p[0]) + '" data-my="' + I.r(p[1]) + '" ' +
      'tabindex="0" role="button" aria-label="' + label + '">' + inner + '</g>';
  }

  /** Markers for the overlay layer, built on demand by app.js. */
  function marker(kind, x, y, label) {
    if (kind === 'pin') {
      return '<g class="pinpos" transform="translate(' + x + ',' + (y - 2) + ')">' +
        '<g class="pin"><circle r="22" fill="#fff" stroke="#6E4A5F" stroke-width="3.5"/>' +
        heartPath(0, 1, 0.66, '#FF6FA5') + '</g></g>';
    }
    var w = label.length * 16 + 56;
    return '<g class="tagpos" transform="translate(' + x + ',' + y + ')">' +
      '<g class="tag"><rect x="' + (-w / 2) + '" y="-30" width="' + w +
      '" height="54" rx="27" fill="#fff" stroke="#6E4A5F" stroke-width="3.5"/>' +
      '<text class="tagtxt" x="0" y="6" text-anchor="middle">' + label +
      '</text></g></g>';
  }

  /* ============================================================
     SHELL — walls, floor, trim
     ============================================================ */
  function shell(C) {
    var s = '';

    s += '<polygon points="' + poly([[0, 0, 0], [W, 0, 0], [W, H, 0], [0, H, 0]]) +
      '" fill="' + C.wallR + '"/>';
    s += '<polygon points="' + poly([[0, 0, 0], [0, 0, D], [0, H, D], [0, H, 0]]) +
      '" fill="' + C.wallL + '"/>';

    /* soft vertical stripes */
    var x, z, i, j;
    s += '<g transform="' + planeZ(0, H) + '">';
    for (x = 0; x < W; x += 96) {
      s += '<rect x="' + x + '" y="0" width="48" height="' + H + '" fill="' + C.wallRs + '"/>';
    }
    s += '</g><g transform="' + planeX(0, H) + '">';
    for (z = 0; z < D; z += 96) {
      s += '<rect x="' + z + '" y="0" width="48" height="' + H + '" fill="' + C.wallLs + '"/>';
    }
    s += '</g>';

    /* scattered tiny wall hearts */
    s += '<g transform="' + planeZ(0, H) + '" opacity=".5">';
    for (i = 0; i < 7; i++) s += heartPath(130 + i * 158, 402 + (i % 2) * 74, 0.9, C.trim);
    s += '</g><g transform="' + planeX(0, H) + '" opacity=".45">';
    for (j = 0; j < 4; j++) s += heartPath(120 + j * 172, 424 + (j % 2) * 62, 0.9, C.trim);
    s += '</g>';

    /* picture rail along the top */
    s += '<g transform="' + planeZ(0, H) + '"><rect x="0" y="0" width="' + W +
      '" height="26" fill="' + C.trim + '"/></g>';
    s += '<g transform="' + planeX(0, H) + '"><rect x="0" y="0" width="' + D +
      '" height="26" fill="' + sh(C.trim, -0.08) + '"/></g>';

    /* floor + planks */
    s += '<polygon points="' + poly([[0, 0, 0], [W, 0, 0], [W, 0, D], [0, 0, D]]) +
      '" fill="' + C.floor + '"/>';
    s += '<g transform="' + planeY(0) + '" stroke="' + C.floorLine +
      '" stroke-width="3" opacity=".55">';
    for (z = 100; z < D; z += 100) {
      s += '<line x1="0" y1="' + z + '" x2="' + W + '" y2="' + z + '"/>';
    }
    s += '</g>';

    /* skirting boards */
    s += '<g transform="' + planeZ(0, H) + '"><rect x="0" y="' + (H - 40) +
      '" width="' + W + '" height="40" fill="' + C.skirt + '"/></g>';
    s += '<g transform="' + planeX(0, H) + '"><rect x="0" y="' + (H - 40) +
      '" width="' + D + '" height="40" fill="' + sh(C.skirt, -0.05) + '"/></g>';

    /* outline */
    s += '<g fill="none" stroke="' + C.ink + '" stroke-width="5" ' +
      'stroke-linejoin="round" stroke-linecap="round">' +
      '<polyline points="' + poly([[0, H, D], [0, H, 0], [W, H, 0]]) + '"/>' +
      '<polyline points="' + poly([[0, H, 0], [0, 0, 0]]) + '"/>' +
      '<polyline points="' + poly([[0, H, D], [0, 0, D], [W, 0, D], [W, 0, 0], [W, H, 0]]) + '"/>' +
      '</g>';

    return s;
  }

  /* ============================================================
     WINDOW (left wall) — doubles as the day / night switch
     ============================================================ */
  function curtain(x, y, w, h, C, flip) {
    var s = '<g transform="translate(' + x + ',' + y + ')' +
      (flip ? ' scale(-1,1) translate(' + (-w) + ',0)' : '') + '">';
    s += '<path d="M0,0 h' + w + ' v' + (h - 40) +
      ' q' + (-w * 0.34) + ',26 ' + (-w * 0.66) + ',0' +
      ' q' + (-w * 0.2) + ',-18 ' + (-w * 0.34) + ',6 Z" fill="' + C.pink +
      '" stroke="' + C.ink + '" stroke-width="4.5" stroke-linejoin="round"/>';
    s += '<g stroke="' + sh(C.pink, -0.16) + '" stroke-width="6" ' +
      'stroke-linecap="round" opacity=".75">' +
      '<path d="M20,14 v' + (h - 78) + '"/><path d="M42,14 v' + (h - 86) + '"/>' +
      '<path d="M62,14 v' + (h - 94) + '"/></g></g>';
    return s;
  }

  function windowUnit(C, night) {
    var g = '<g transform="' + planeX(0, H) + '">';

    g += '<rect x="322" y="52" width="306" height="306" rx="10" fill="' +
      C.white + '" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<rect x="344" y="74" width="262" height="262" rx="4" fill="url(#skyGrad)"/>';

    var i;
    if (!night) {
      g += '<circle cx="562" cy="128" r="34" fill="' + C.sun + '"/>';
      g += '<g fill="#FFFFFF" opacity=".92">' +
        '<ellipse cx="408" cy="148" rx="42" ry="22"/>' +
        '<ellipse cx="438" cy="138" rx="28" ry="18"/>' +
        '<ellipse cx="532" cy="214" rx="34" ry="17"/></g>';
      g += '<rect x="344" y="314" width="262" height="22" fill="#BFE9C6"/>';
      g += '<path d="M344,300 C400,286 430,250 470,236 C505,224 545,232 606,214" ' +
        'fill="none" stroke="#8C6B57" stroke-width="9" stroke-linecap="round"/>';
      for (i = 0; i < 9; i++) {
        var bx = 366 + i * 28, by = 292 - i * 9 + (i % 2 ? 16 : -8);
        g += '<g transform="translate(' + bx + ',' + by + ')">' +
          '<circle r="11" fill="#FFC5DC"/><circle r="11" cx="9" cy="7" fill="#FFB2D0"/>' +
          '<circle r="10" cx="-8" cy="7" fill="#FFD3E5"/><circle r="4" fill="#FFF0B0"/></g>';
      }
    } else {
      for (i = 0; i < 24; i++) {
        var sx2 = 356 + (i * 97) % 236, sy2 = 88 + (i * 53) % 196;
        g += '<circle cx="' + sx2 + '" cy="' + sy2 + '" r="' +
          (i % 3 === 0 ? 3.4 : 2) + '" fill="#FFF8D8" opacity="' +
          (0.45 + (i % 4) * 0.16) + '"/>';
      }
      g += '<path d="M556,102 a38,38 0 1,0 26,64 a30,30 0 1,1 -26,-64 Z" fill="#FFF4C9"/>';
      g += '<rect x="344" y="300" width="262" height="36" fill="#2C3560"/>';
      g += '<path d="M344,300 C400,286 430,262 470,252 C505,244 545,250 606,236" ' +
        'fill="none" stroke="#1C2244" stroke-width="9" stroke-linecap="round"/>';
    }

    /* mullions + reveal */
    g += '<g fill="' + C.white + '" stroke="' + C.ink + '" stroke-width="4">' +
      '<rect x="466" y="74" width="18" height="262"/>' +
      '<rect x="344" y="196" width="262" height="18"/></g>';
    g += '<rect x="344" y="74" width="262" height="262" rx="4" fill="none" ' +
      'stroke="' + C.ink + '" stroke-width="4"/>';
    g += '<rect x="304" y="358" width="342" height="22" rx="8" fill="' + C.white +
      '" stroke="' + C.ink + '" stroke-width="4.5"/>';

    /* curtains + rail */
    g += curtain(288, 42, 78, 330, C, false);
    g += curtain(584, 42, 78, 330, C, true);
    g += '<rect x="274" y="34" width="386" height="16" rx="8" fill="' + C.woodD +
      '" stroke="' + C.ink + '" stroke-width="4"/>';
    g += '</g>';

    return hot('window', 'Day / night', [0, 460, 466], g)
      .replace('class="hot"', 'class="hot hot--plain"');
  }

  /* ============================================================
     LEFT WALL — heart garland + rainbow decal above the bed
     ============================================================ */
  function leftWallDecor(C) {
    var g = '<g transform="' + planeX(0, H) + '">';

    g += '<path d="M690,58 Q840,124 990,58" fill="none" stroke="' + C.ink +
      '" stroke-width="4"/>';
    var cols = [C.pink, C.butter, C.mint, C.lav];
    for (var i = 0; i <= 6; i++) {
      var t = i / 6, u = 1 - t;
      var hx = u * u * 690 + 2 * u * t * 840 + t * t * 990;
      var hy = u * u * 58 + 2 * u * t * 124 + t * t * 58;
      g += '<line x1="' + I.r(hx) + '" y1="' + I.r(hy) + '" x2="' + I.r(hx) +
        '" y2="' + I.r(hy + 22) + '" stroke="' + C.ink + '" stroke-width="3"/>';
      g += heartPath(I.r(hx), I.r(hy + 34), 1.2, cols[i % 4], C.ink);
    }

    g += '<g transform="translate(842,270)">';
    var bands = [C.pink, C.peach, C.butter, C.mint, C.lav];
    for (var b = 0; b < bands.length; b++) {
      var rr = 100 - b * 18;
      g += '<path d="M' + (-rr) + ',0 a' + rr + ',' + rr + ' 0 0,1 ' + (rr * 2) +
        ',0" fill="none" stroke="' + bands[b] + '" stroke-width="18"/>';
    }
    g += '<g fill="' + C.white + '" stroke="' + C.ink + '" stroke-width="4">' +
      '<ellipse cx="-93" cy="6" rx="36" ry="22"/>' +
      '<ellipse cx="93" cy="6" rx="36" ry="22"/></g></g>';

    g += '</g>';
    return g;
  }

  /* ============================================================
     RIGHT WALL — corkboard (hotspot), poster, clock
     ============================================================ */
  function corkboard(C) {
    var g = '<g transform="' + planeZ(0, H) + '">';
    g += '<rect x="540" y="106" width="286" height="230" rx="14" fill="' + C.woodD +
      '" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<rect x="556" y="122" width="254" height="198" rx="6" fill="' + C.cork + '"/>';

    var photos = [
      { x: 570, y: 138, rot: -6, c: C.mint },
      { x: 654, y: 132, rot: 4, c: C.lav },
      { x: 738, y: 142, rot: -3, c: C.peach },
      { x: 594, y: 234, rot: 5, c: C.butter },
      { x: 704, y: 230, rot: -5, c: C.pink }
    ];
    photos.forEach(function (p) {
      g += '<g transform="rotate(' + p.rot + ' ' + p.x + ' ' + p.y + ')">' +
        '<rect x="' + p.x + '" y="' + p.y + '" width="66" height="76" rx="3" ' +
        'fill="#fff" stroke="' + C.ink + '" stroke-width="3"/>' +
        '<rect x="' + (p.x + 6) + '" y="' + (p.y + 6) + '" width="54" height="50" ' +
        'fill="' + p.c + '"/>' +
        '<circle cx="' + (p.x + 33) + '" cy="' + (p.y + 3) + '" r="6.5" fill="' +
        C.pinkD + '" stroke="' + C.ink + '" stroke-width="2.5"/></g>';
    });
    g += '<rect x="552" y="188" width="58" height="18" rx="2" fill="' + C.mint +
      '" opacity=".85" transform="rotate(-8 581 197)"/>';
    g += '</g>';
    return hot('experience', 'Experience', [683, 572, 0], g);
  }

  function poster(C) {
    var g = '<g transform="' + planeZ(0, H) + '">';
    g += '<rect x="812" y="66" width="196" height="184" rx="8" fill="' + C.cream +
      '" stroke="' + C.ink + '" stroke-width="5"/>';
    g += '<g transform="translate(910,176)">';
    var bands = [C.pink, C.butter, C.mint];
    for (var b = 0; b < 3; b++) {
      var rr = 68 - b * 18;
      g += '<path d="M' + (-rr) + ',0 a' + rr + ',' + rr + ' 0 0,1 ' + (rr * 2) +
        ',0" fill="none" stroke="' + bands[b] + '" stroke-width="16"/>';
    }
    g += '</g>';
    g += '<text class="postertxt" x="910" y="226" text-anchor="middle">ship it &#9825;</text>';
    g += '</g>';
    return g;
  }

  function clock(C) {
    var g = '<g transform="' + planeZ(0, H) + '">';
    g += '<circle cx="1094" cy="150" r="48" fill="' + C.white + '" stroke="' +
      C.ink + '" stroke-width="5"/>';
    g += '<circle cx="1094" cy="150" r="38" fill="none" stroke="' + C.pinkL +
      '" stroke-width="4"/>';
    g += heartPath(1094, 122, 0.5, C.pinkD);
    g += '<g stroke="' + C.ink + '" stroke-width="5" stroke-linecap="round">' +
      '<line x1="1094" y1="150" x2="1094" y2="124"/>' +
      '<line x1="1094" y1="150" x2="1118" y2="160"/></g>';
    g += '<circle cx="1094" cy="150" r="5" fill="' + C.pinkD + '"/></g>';
    return g;
  }

  /* ============================================================
     BOOKSHELF  ->  Skills
     ============================================================ */
  function bookshelf(C) {
    var X = 200, Z = 10, WD = 300, DP = 110, HT = 430;
    var g = shadow(X + WD / 2, Z + DP + 26, WD * 0.62, 34);
    g += box({ x: X, y: 0, z: Z, w: WD, h: HT, d: DP, color: C.wood });

    var g2 = '<g transform="' + planeZ(Z + DP, HT) + '">';
    g2 += '<rect x="' + (X + 14) + '" y="14" width="' + (WD - 28) + '" height="' +
      (HT - 28) + '" fill="' + sh(C.woodD, -0.14) + '"/>';

    var shelves = [128, 250, 372];
    var books = [
      [[C.pink, 20, 92], [C.mint, 16, 80], [C.lav, 22, 96], [C.butter, 14, 74],
       [C.peach, 18, 88], [C.pinkD, 24, 100], [C.mintD, 15, 70]],
      [[C.lav, 18, 84], [C.butter, 22, 96], [C.pink, 16, 74], [C.mint, 20, 90],
       [C.peach, 15, 66], [C.lavD, 23, 98]],
      [[C.mint, 22, 80], [C.pinkD, 17, 92], [C.butter, 19, 70], [C.lav, 21, 86]]
    ];
    shelves.forEach(function (sy, si) {
      var cx = X + 26, k;
      books[si].forEach(function (bk) {
        var bw = bk[1], bh = bk[2];
        g2 += '<rect x="' + cx + '" y="' + (sy - bh) + '" width="' + bw +
          '" height="' + bh + '" rx="3" fill="' + bk[0] + '" stroke="' + C.ink +
          '" stroke-width="2.5"/>';
        g2 += '<rect x="' + (cx + 3) + '" y="' + (sy - bh + 11) + '" width="' +
          (bw - 6) + '" height="4" fill="' + sh(bk[0], 0.42) + '"/>';
        cx += bw + 5;
      });
      if (si < 2) {
        for (k = 0; k < 3; k++) {
          g2 += '<rect x="' + (X + 212 + (k % 2) * 4) + '" y="' + (sy - 12 - k * 11) +
            '" width="60" height="11" rx="3" fill="' + [C.peach, C.mint, C.lav][k] +
            '" stroke="' + C.ink + '" stroke-width="2.5"/>';
        }
      }
      g2 += '<rect x="' + (X + 14) + '" y="' + sy + '" width="' + (WD - 28) +
        '" height="13" fill="' + C.woodL + '" stroke="' + C.ink + '" stroke-width="2.5"/>';
    });

    /* plant on the top shelf */
    g2 += '<g transform="translate(' + (X + 244) + ',112)">' +
      '<path d="M-20,0 h40 l-6,-26 h-28 Z" fill="' + C.peach + '" stroke="' + C.ink +
      '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M0,-26 C-22,-40 -20,-64 -2,-70 C6,-56 6,-38 0,-26 Z" fill="' + C.mintD + '"/>' +
      '<path d="M0,-26 C20,-42 24,-62 6,-72 C-2,-56 -4,-38 0,-26 Z" fill="' + C.mint + '"/></g>';

    /* hanging label */
    g2 += '<line x1="' + (X + 62) + '" y1="0" x2="' + (X + 62) + '" y2="-24" stroke="' +
      C.ink + '" stroke-width="3"/>' +
      '<rect x="' + (X + 18) + '" y="-70" width="88" height="46" rx="14" fill="' +
      C.pinkL + '" stroke="' + C.ink + '" stroke-width="3.5"/>' +
      '<text class="minitxt" x="' + (X + 62) + '" y="-39" text-anchor="middle">skills</text>';

    g2 += '</g>';
    g += g2;

    return hot('skills', 'Skills', [X + WD / 2, HT + 150, Z + DP / 2], g);
  }

  /* ============================================================
     FLOATING SHELF (left wall)  ->  Achievements
     ============================================================ */
  function trophyShelf(C) {
    var Y = 424;
    var g = box({ x: 0, y: Y, z: 56, w: 126, h: 18, d: 216, color: C.woodL });
    g += '<polygon points="' + poly([[8, Y, 76], [8, Y - 54, 76], [88, Y, 76]]) +
      '" fill="' + C.woodD + '" stroke="' + C.ink + '" stroke-width="3"/>';
    g += '<polygon points="' + poly([[8, Y, 250], [8, Y - 54, 250], [88, Y, 250]]) +
      '" fill="' + C.woodD + '" stroke="' + C.ink + '" stroke-width="3"/>';

    /* trophy */
    g += at(60, Y + 18, 106) +
      '<g stroke="' + C.ink + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<rect x="-27" y="-14" width="54" height="15" rx="5" fill="' + C.woodD + '"/>' +
      '<rect x="-12" y="-34" width="24" height="22" fill="' + C.butter + '"/>' +
      '<path d="M-30,-86 h60 v20 a30,30 0 0,1 -60,0 Z" fill="' + C.butter + '"/>' +
      '<path d="M-30,-80 q-22,4 -18,24 q3,14 18,12" fill="none"/>' +
      '<path d="M30,-80 q22,4 18,24 q-3,14 -18,12" fill="none"/></g>' +
      star(0, -62, 13, '#FFFFFF') + '</g>';

    /* medal */
    g += at(46, Y + 18, 178) +
      '<g stroke="' + C.ink + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<path d="M-15,-60 l15,28 l15,-28 Z" fill="' + C.pink + '"/>' +
      '<circle cx="0" cy="-16" r="20" fill="' + C.butter + '"/></g>' +
      star(0, -16, 11, '#FFFFFF') + '</g>';

    /* leaning frame */
    g += box({ x: 20, y: Y + 18, z: 226, w: 14, h: 76, d: 62, color: C.cream });
    g += at(34, Y + 58, 257) + heartPath(0, 0, 0.95, C.pinkD) + '</g>';

    /* label hangs just below the shelf — above it would collide with the trophy */
    return hot('achievements', 'Achievements', [62, Y - 44, 164], g);
  }

  /* ============================================================
     DESK + LAPTOP  ->  Projects
     ============================================================ */
  function desk(C, night) {
    var X = 760, Z = 10, WD = 420, DP = 170, TOP = 132;
    var g = shadow(X + WD / 2, Z + DP + 20, WD * 0.58, 40);

    g += box({ x: X + 10, y: 0, z: Z + 14, w: 18, h: TOP, d: 142, color: C.woodD });
    g += box({ x: X + WD - 28, y: 0, z: Z + 14, w: 18, h: TOP, d: 142, color: C.woodD });

    /* drawer unit */
    g += box({ x: X + 248, y: 0, z: Z + 18, w: 152, h: TOP - 6, d: 138, color: C.wood });
    g += '<g transform="' + planeZ(Z + 156, TOP - 6) + '">' +
      '<rect x="' + (X + 260) + '" y="14" width="128" height="46" rx="8" fill="' +
      C.woodL + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="' + (X + 324) + '" cy="37" r="7" fill="' + C.pinkD + '"/>' +
      '<rect x="' + (X + 260) + '" y="70" width="128" height="46" rx="8" fill="' +
      C.woodL + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="' + (X + 324) + '" cy="93" r="7" fill="' + C.pinkD + '"/></g>';

    g += box({ x: X, y: TOP, z: Z, w: WD, h: 18, d: DP, color: C.woodL });
    var SURF = TOP + 18;

    /* desk mat */
    g += '<g transform="' + planeY(SURF + 1) + '">' +
      '<rect x="' + (X + 58) + '" y="' + (Z + 26) + '" width="304" height="122" rx="20" ' +
      'fill="' + C.pinkL + '" opacity=".85"/></g>';

    /* laptop */
    var LX = X + 118, LZ = Z + 44;
    g += box({ x: LX, y: SURF, z: LZ, w: 178, h: 9, d: 122, color: C.lav });
    g += '<g transform="' + planeY(SURF + 9.5) + '" opacity=".5">' +
      '<rect x="' + (LX + 18) + '" y="' + (LZ + 44) + '" width="142" height="60" rx="8" ' +
      'fill="' + sh(C.lav, -0.24) + '"/></g>';
    g += box({ x: LX, y: SURF + 9, z: LZ, w: 178, h: 124, d: 12, color: C.lav });
    g += '<g transform="' + planeZ(LZ + 12, SURF + 133) + '">' +
      '<rect x="' + (LX + 10) + '" y="10" width="158" height="104" rx="7" fill="' +
      C.screen + '"/>';
    var lines = [[16, 74], [26, 52], [26, 96], [36, 60], [16, 84], [26, 44]];
    lines.forEach(function (ln, i) {
      g += '<rect x="' + (LX + 20 + ln[0]) + '" y="' + (24 + i * 14) + '" width="' +
        ln[1] + '" height="7" rx="3.5" fill="' +
        [C.screenGlow, C.pinkL, C.butter][i % 3] + '" opacity=".92"/>';
    });
    g += heartPath(LX + 146, 100, 0.74, C.pinkD) + '</g>';
    if (night) {
      g += at(LX + 89, SURF + 72, LZ + 12) +
        '<ellipse rx="170" ry="120" fill="url(#glowScreen)" opacity=".5"/></g>';
    }

    /* mug */
    g += at(X + 352, SURF, Z + 64) +
      '<g stroke="' + C.ink + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<path d="M22,-40 a15,15 0 0,1 0,24" fill="none"/>' +
      '<path d="M-22,-46 h44 v33 a22,10 0 0,1 -44,0 Z" fill="' + C.mint + '"/>' +
      '<ellipse cx="0" cy="-46" rx="22" ry="9" fill="' + sh(C.mint, 0.3) + '"/></g>' +
      heartPath(0, -28, 0.52, C.white) +
      '<g class="steam" stroke="' + C.white + '" stroke-width="4" fill="none" ' +
      'stroke-linecap="round" opacity=".85">' +
      '<path d="M-8,-58 q-9,-13 0,-24"/><path d="M9,-58 q9,-13 0,-24"/></g></g>';

    /* pen cup */
    g += at(X + 40, SURF, Z + 44) +
      '<g stroke-linecap="round">' +
      '<line x1="-6" y1="-28" x2="-11" y2="-66" stroke="' + C.pink + '" stroke-width="7"/>' +
      '<line x1="4" y1="-28" x2="9" y2="-70" stroke="' + C.mintD + '" stroke-width="7"/>' +
      '<line x1="-1" y1="-28" x2="0" y2="-58" stroke="' + C.butter + '" stroke-width="7"/></g>' +
      '<path d="M-18,-34 h36 v27 a18,8 0 0,1 -36,0 Z" fill="' + C.lavD + '" stroke="' +
      C.ink + '" stroke-width="3.5" stroke-linejoin="round"/></g>';

    /* sticky note */
    g += '<g transform="' + planeY(SURF + 2) + '">' +
      '<rect x="' + (X + 312) + '" y="' + (Z + 110) + '" width="48" height="48" rx="4" ' +
      'fill="' + C.butter + '" stroke="' + C.ink + '" stroke-width="2.5" ' +
      'transform="rotate(8 ' + (X + 336) + ' ' + (Z + 134) + ')"/></g>';

    return hot('projects', 'Projects', [X + WD / 2, SURF + 226, Z + DP / 2], g);
  }

  function chair(C) {
    var X = 900, Z = 248;
    var g = shadow(X + 80, Z + 80, 96, 42);
    [[X + 14, Z + 12], [X + 130, Z + 12], [X + 14, Z + 120], [X + 130, Z + 120]]
      .forEach(function (l) {
        g += box({ x: l[0], y: 0, z: l[1], w: 16, h: 108, d: 16, color: C.woodD });
      });
    g += box({ x: X, y: 108, z: Z, w: 160, h: 18, d: 150, color: C.wood });
    g += box({ x: X + 6, y: 126, z: Z + 8, w: 148, h: 16, d: 134, color: C.pink });
    g += box({ x: X, y: 126, z: Z + 132, w: 160, h: 156, d: 18, color: C.wood });
    g += '<g transform="' + planeZ(Z + 150, 282) + '">' +
      heartPath(X + 80, 68, 1.6, C.pinkL) + '</g>';
    return g;
  }

  /* ============================================================
     NIGHTSTAND  ->  Contact
     ============================================================ */
  function nightstand(C, night) {
    var X = 10, Z = 604, WD = 162, DP = 132, HT = 152;
    var g = shadow(X + WD / 2, Z + DP + 14, 100, 34);
    g += box({ x: X, y: 0, z: Z, w: WD, h: HT, d: DP, color: C.wood });

    /* drawer fronts face into the room (+x) */
    g += '<g transform="' + planeX(X + WD, HT) + '">' +
      '<rect x="' + (Z + 14) + '" y="16" width="104" height="52" rx="8" fill="' +
      C.woodL + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="' + (Z + 66) + '" cy="42" r="8" fill="' + C.pinkD + '"/>' +
      '<rect x="' + (Z + 14) + '" y="80" width="104" height="52" rx="8" fill="' +
      C.woodL + '" stroke="' + C.ink + '" stroke-width="3"/>' +
      '<circle cx="' + (Z + 66) + '" cy="106" r="8" fill="' + C.pinkD + '"/></g>';

    if (night) {
      g += at(X + 52, HT + 100, Z + 44) +
        '<ellipse rx="250" ry="190" fill="url(#glowWarm)" opacity=".7"/></g>';
    }

    /* lamp */
    g += at(X + 52, HT, Z + 44) +
      '<g stroke="' + C.ink + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<ellipse cx="0" cy="-4" rx="27" ry="10" fill="' + C.pinkD + '"/>' +
      '<rect x="-4" y="-74" width="8" height="68" fill="' + C.woodD + '"/>' +
      '<path d="M-35,-74 h70 l-13,-54 h-44 Z" fill="' +
      (night ? sh(C.butter, 0.34) : C.butter) + '"/></g>' +
      '<path d="M-35,-74 h70 l-13,-54 h-44 Z" fill="url(#lampSheen)" opacity=".55"/></g>';

    /* phone, face up, screen on */
    g += box({ x: X + 92, y: HT, z: Z + 44, w: 50, h: 8, d: 88, color: '#3B2C4A' });
    g += '<g transform="' + planeY(HT + 8.6) + '">' +
      '<rect x="' + (X + 96) + '" y="' + (Z + 48) + '" width="42" height="80" rx="7" ' +
      'fill="' + C.screenGlow + '"/></g>';
    g += at(X + 117, HT + 9, Z + 88) + heartPath(0, 0, 0.58, C.pinkD) + '</g>';

    /* vase */
    g += at(X + 140, HT, Z + 20) +
      '<g stroke="' + C.ink + '" stroke-width="3" stroke-linejoin="round">' +
      '<line x1="0" y1="-26" x2="-5" y2="-58" stroke="' + C.mintD + '" stroke-width="4"/>' +
      '<line x1="0" y1="-26" x2="9" y2="-52" stroke="' + C.mintD + '" stroke-width="4"/>' +
      '<path d="M-11,-27 h22 l-4,27 h-14 Z" fill="' + C.mint + '"/></g>' +
      '<circle cx="-5" cy="-62" r="9" fill="' + C.pinkL + '"/>' +
      '<circle cx="9" cy="-56" r="8" fill="' + C.butter + '"/></g>';

    return hot('contact', 'Contact', [X + WD / 2, HT + 178, Z + DP / 2], g);
  }

  /* ============================================================
     BED  ->  About me
     ============================================================ */
  function bunny(C) {
    return '<g class="bob">' +
      '<g stroke="' + C.ink + '" stroke-width="3.5" stroke-linejoin="round">' +
      '<ellipse cx="-19" cy="-97" rx="11" ry="30" fill="' + C.cream +
      '" transform="rotate(-10 -19 -97)"/>' +
      '<ellipse cx="15" cy="-99" rx="11" ry="30" fill="' + C.cream +
      '" transform="rotate(12 15 -99)"/>' +
      '<ellipse cx="0" cy="-20" rx="35" ry="26" fill="' + C.cream + '"/>' +
      '<circle cx="-2" cy="-58" r="31" fill="' + C.cream + '"/></g>' +
      '<ellipse cx="-19" cy="-99" rx="5" ry="20" fill="' + C.pinkL +
      '" transform="rotate(-10 -19 -99)"/>' +
      '<ellipse cx="15" cy="-101" rx="5" ry="20" fill="' + C.pinkL +
      '" transform="rotate(12 15 -101)"/>' +
      '<g fill="' + C.ink + '"><circle cx="-13" cy="-62" r="3.8"/>' +
      '<circle cx="9" cy="-62" r="3.8"/></g>' +
      '<path d="M-6,-51 q4,6 8,0" fill="none" stroke="' + C.ink +
      '" stroke-width="3" stroke-linecap="round"/>' +
      '<g fill="' + C.pinkL + '" opacity=".95"><ellipse cx="-23" cy="-52" rx="7.5" ry="5"/>' +
      '<ellipse cx="19" cy="-52" rx="7.5" ry="5"/></g></g>';
  }

  function bed(C) {
    var Z0 = 714, DP = 280;
    var g = shadow(212, Z0 + DP / 2 + 18, 194, 118);

    /* headboard against the left wall */
    g += box({ x: 8, y: 0, z: Z0, w: 46, h: 296, d: DP, color: C.wood });
    g += '<g transform="' + planeX(54, 296) + '">' +
      '<rect x="' + (Z0 + 24) + '" y="28" width="' + (DP - 48) + '" height="118" rx="20" ' +
      'fill="' + C.woodL + '" stroke="' + C.ink + '" stroke-width="3.5"/></g>';

    g += box({ x: 54, y: 0, z: Z0 + 8, w: 330, h: 74, d: DP - 16, color: C.woodD });
    g += box({ x: 54, y: 74, z: Z0 + 2, w: 330, h: 58, d: DP - 4, color: C.cream });
    g += box({ x: 54, y: 132, z: Z0 - 2, w: 336, h: 48, d: DP + 4, color: C.pink });

    /* printed hearts + turned-down sheet */
    g += '<g transform="' + planeY(180.6) + '" opacity=".5">';
    for (var i = 0; i < 3; i++) {
      for (var j = 0; j < 4; j++) {
        g += heartPath(152 + i * 80, Z0 + 44 + j * 60, 1.15, C.pinkL);
      }
    }
    g += '</g><g transform="' + planeY(181) + '">' +
      '<rect x="54" y="' + (Z0 - 2) + '" width="78" height="' + (DP + 4) + '" fill="' +
      C.cream + '" opacity=".95"/></g>';

    /* pillows */
    [Z0 + 66, Z0 + 180].forEach(function (pz) {
      g += at(98, 182, pz) + '<g transform="skewY(-26)">' +
        '<rect x="-54" y="-46" width="118" height="80" rx="27" fill="' + C.white +
        '" stroke="' + C.ink + '" stroke-width="4"/>' +
        '<rect x="-42" y="-34" width="94" height="56" rx="19" fill="none" stroke="' +
        C.pinkL + '" stroke-width="4"/></g></g>';
    });

    g += at(272, 180, Z0 + 122) + bunny(C) + '</g>';

    return hot('about', 'About me', [212, 352, Z0 + DP / 2], g);
  }

  /* ============================================================
     RUG, CAT, BEANBAG, PLANTS
     ============================================================ */
  function rug(C) {
    var cx = 680, cz = 520;
    var g = '<g transform="' + planeY(1) + '">';
    g += '<circle cx="' + cx + '" cy="' + cz + '" r="272" fill="' + C.pinkL + '"/>';
    for (var i = 0; i < 32; i++) {
      var a = (Math.PI * 2 / 32) * i;
      g += '<circle cx="' + I.r(cx + Math.cos(a) * 272) + '" cy="' +
        I.r(cz + Math.sin(a) * 272) + '" r="29" fill="' + C.pinkL + '"/>';
    }
    g += '<circle cx="' + cx + '" cy="' + cz + '" r="212" fill="' + C.cream + '"/>';
    g += '<circle cx="' + cx + '" cy="' + cz + '" r="150" fill="' + C.pink + '" opacity=".5"/>';
    g += '<circle cx="' + cx + '" cy="' + cz + '" r="88" fill="' + C.cream + '"/>';
    g += heartPath(cx, cz - 6, 3.4, C.pinkD) + '</g>';
    return g;
  }

  function cat(C) {
    var g = at(700, 0, 552, ' class="catgrp"') +
      '<ellipse cx="6" cy="-6" rx="78" ry="24" fill="#7A4E6B" opacity=".16"/>' +
      '<g stroke="' + C.ink + '" stroke-width="4" stroke-linejoin="round">' +
      '<path d="M54,-32 q48,6 34,-26 q-8,-16 -20,-4 q11,10 -2,17 q-8,4 -12,13 Z" fill="' +
      C.cream + '"/>' +
      '<ellipse cx="0" cy="-34" rx="72" ry="42" fill="' + C.cream + '"/>' +
      '<path d="M-66,-58 l-6,-31 l27,15 Z" fill="' + C.cream + '"/>' +
      '<path d="M-24,-71 l10,-29 l17,25 Z" fill="' + C.cream + '"/>' +
      '<circle cx="-45" cy="-52" r="34" fill="' + C.cream + '"/></g>' +
      '<path d="M-65,-59 l-4,-21 l18,10 Z" fill="' + C.pinkL + '"/>' +
      '<path d="M-24,-70 l7,-20 l12,17 Z" fill="' + C.pinkL + '"/>' +
      '<g fill="none" stroke="' + C.ink + '" stroke-width="3.5" stroke-linecap="round">' +
      '<path d="M-59,-54 q7,8 13,0"/><path d="M-37,-54 q7,8 13,0"/></g>' +
      '<path d="M-45,-42 l-6,5 h12 Z" fill="' + C.pinkD + '"/>' +
      '<g fill="' + C.pinkL + '" opacity=".9"><ellipse cx="-66" cy="-40" rx="8" ry="5"/>' +
      '<ellipse cx="-24" cy="-40" rx="8" ry="5"/></g>' +
      '<g stroke="' + C.ink + '" stroke-width="2.5" opacity=".65" stroke-linecap="round">' +
      '<path d="M-74,-46 l-21,-6"/><path d="M-74,-38 l-21,4"/>' +
      '<path d="M-16,-46 l21,-6"/><path d="M-16,-38 l21,4"/></g>' +
      '<g class="zzz" fill="' + C.lavD + '">' +
      '<text class="minitxt" x="-56" y="-106">z</text>' +
      '<text class="minitxt" x="-28" y="-132" style="font-size:26px">z</text></g></g>';
    return hot('secret', 'Mochi', [700, 172, 552], g);
  }

  /* ============================================================
     SCHOOL BAG  ->  Education
     ============================================================ */
  function schoolBag(C) {
    var x = 580, z = 44;
    var navy = '#4A3A63';
    var g = shadow(x, z + 16, 74, 32);

    g += at(x, 0, z) +
      /* shoulder straps peeking out behind */
      '<g fill="none" stroke="' + sh(C.lav, -0.34) + '" stroke-width="13" ' +
      'stroke-linecap="round">' +
      '<path d="M-36,-116 q-28,44 -20,100"/><path d="M36,-116 q28,44 20,100"/></g>' +
      /* body */
      '<rect x="-62" y="-132" width="124" height="128" rx="32" fill="' + C.lav +
      '" stroke="' + C.ink + '" stroke-width="4"/>' +
      /* front pocket */
      '<rect x="-44" y="-60" width="88" height="50" rx="18" fill="' +
      sh(C.lav, 0.2) + '" stroke="' + C.ink + '" stroke-width="4"/>' +
      '<path d="M-34,-46 h68" stroke="' + C.ink + '" stroke-width="3" opacity=".45"/>' +
      /* top flap */
      '<path d="M-62,-72 v-28 a32,32 0 0,1 32,-32 h60 a32,32 0 0,1 32,32 v28 Z" ' +
      'fill="' + C.lavD + '" stroke="' + C.ink + '" stroke-width="4" ' +
      'stroke-linejoin="round"/>' +
      /* buckles */
      '<g fill="' + C.butter + '" stroke="' + C.ink + '" stroke-width="3">' +
      '<rect x="-34" y="-82" width="22" height="17" rx="5"/>' +
      '<rect x="12" y="-82" width="22" height="17" rx="5"/></g>' +
      heartPath(0, -30, 0.95, C.pinkD) +
      /* mortarboard resting on top */
      '<g transform="translate(4,-156)">' +
      '<path d="M-15,4 h30 v17 a15,7 0 0,1 -30,0 Z" fill="' + navy + '" stroke="' +
      C.ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<polygon points="0,-17 47,3 0,23 -47,3" fill="' + navy + '" stroke="' +
      C.ink + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M0,3 q28,5 31,19" fill="none" stroke="' + C.butter +
      '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="0" cy="3" r="5.5" fill="' + C.butter + '" stroke="' + C.ink +
      '" stroke-width="2.5"/>' +
      '<path d="M31,22 l-5,21 h10 Z" fill="' + C.butter + '" stroke="' + C.ink +
      '" stroke-width="2.5" stroke-linejoin="round"/></g>' +
      '</g>';

    return hot('education', 'Education', [x, 290, z], g);
  }

  function beanbag(C) {
    var g = shadow(300, 494, 118, 52);
    g += at(300, 0, 466) +
      '<path d="M-104,-6 C-118,-74 -64,-126 4,-124 C76,-122 118,-76 104,-8 ' +
      'C88,28 -86,30 -104,-6 Z" fill="' + C.mint + '" stroke="' + C.ink +
      '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M-72,-42 C-52,-94 24,-106 62,-76" fill="none" stroke="' +
      sh(C.mint, 0.36) + '" stroke-width="9" stroke-linecap="round"/>' +
      star(48, -66, 21, C.butter) + '</g>';
    return g;
  }

  function plant(C, x, z, scale) {
    var s = scale || 1;
    var g = shadow(x, z + 12, 66 * s, 28 * s);
    g += at(x, 0, z) + '<g transform="scale(' + s + ')">' +
      '<g stroke="' + C.ink + '" stroke-width="4" stroke-linejoin="round">' +
      '<path d="M-48,-84 C-62,-40 -30,-14 0,-40 C22,-74 6,-98 -48,-84 Z" fill="' + C.mintD + '"/>' +
      '<path d="M52,-92 C68,-44 32,-16 2,-44 C-18,-80 -4,-106 52,-92 Z" fill="' + C.mint + '"/>' +
      '<path d="M0,-152 C-34,-124 -30,-70 0,-52 C30,-72 34,-124 0,-152 Z" fill="' + C.mintD + '"/>' +
      '<path d="M-44,-4 h88 l-12,-60 h-64 Z" fill="' + C.peach + '"/>' +
      '<rect x="-52" y="-78" width="104" height="22" rx="9" fill="' + sh(C.peach, 0.22) + '"/></g>' +
      heartPath(0, -28, 0.85, C.pinkD) + '</g></g>';
    return g;
  }

  /* ============================================================
     FAIRY LIGHTS strung across the corner
     ============================================================ */
  function fairyLights(C, night) {
    var A = project(0, H - 48, 660), B = project(830, H - 48, 0);
    var mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2 + 120;
    var cols = [C.pink, C.butter, C.mint, C.lav];
    var g = '<g class="fairy"><path d="M' + I.r(A[0]) + ',' + I.r(A[1]) + ' Q' +
      I.r(mx) + ',' + I.r(my) + ' ' + I.r(B[0]) + ',' + I.r(B[1]) +
      '" fill="none" stroke="' + C.ink + '" stroke-width="4" opacity=".85"/>';
    for (var i = 1; i < 13; i++) {
      var t = i / 13, u = 1 - t;
      var px = u * u * A[0] + 2 * u * t * mx + t * t * B[0];
      var py = u * u * A[1] + 2 * u * t * my + t * t * B[1];
      g += '<g class="bulb" style="--i:' + i + '" transform="translate(' +
        I.r(px) + ',' + I.r(py) + ')">';
      if (night) {
        g += '<circle cy="25" r="44" fill="' + cols[i % 4] +
          '" opacity=".55" filter="url(#blurSoft)"/>' +
          '<circle cy="25" r="18" fill="#FFF6E2" opacity=".55" filter="url(#blurSoft)"/>';
      }
      g += '<line x1="0" y1="0" x2="0" y2="14" stroke="' + C.ink + '" stroke-width="3"/>' +
        '<circle cx="0" cy="25" r="11" fill="' + cols[i % 4] + '" stroke="' + C.ink +
        '" stroke-width="3"/></g>';
    }
    return g + '</g>';
  }

  /* ============================================================
     DEFS
     ============================================================ */
  function defs(C) {
    return '<defs>' +
      '<filter id="blurSoft" x="-70%" y="-70%" width="240%" height="240%">' +
      '<feGaussianBlur stdDeviation="14"/></filter>' +
      '<linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + C.sky1 + '"/>' +
      '<stop offset="100%" stop-color="' + C.sky2 + '"/></linearGradient>' +
      '<linearGradient id="lampSheen" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity=".7"/>' +
      '<stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="glowWarm">' +
      '<stop offset="0%" stop-color="#FFE9A8" stop-opacity=".95"/>' +
      '<stop offset="100%" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="glowScreen">' +
      '<stop offset="0%" stop-color="#B9F3E4" stop-opacity=".9"/>' +
      '<stop offset="100%" stop-color="#B9F3E4" stop-opacity="0"/></radialGradient>' +
      '</defs>';
  }

  /* ============================================================
     BUILD  (everything is drawn back-to-front by hand)
     ============================================================ */
  function build(night) {
    var C = palette(night);
    var s = defs(C);

    s += '<g class="room">';
    s += shell(C);

    s += windowUnit(C, night);
    s += leftWallDecor(C);
    s += corkboard(C);
    s += poster(C);
    s += clock(C);
    s += fairyLights(C, night);

    s += rug(C);

    s += plant(C, 148, 138, 0.9);
    s += trophyShelf(C);
    s += bookshelf(C);
    s += schoolBag(C);
    s += beanbag(C);
    s += nightstand(C, night);
    s += bed(C);
    s += desk(C, night);
    s += cat(C);
    s += chair(C);
    s += plant(C, 1112, 856, 1);

    if (night) {
      s += '<polygon points="' + poly([[0, 0, 0], [W, 0, 0], [W, 0, D], [0, 0, D]]) +
        '" fill="#2A1E3D" opacity=".2"/>';
    }

    s += '</g><g id="overlay"></g>';
    return s;
  }

  global.ROOM = { build: build, marker: marker, W: W, D: D, H: H, palette: palette };
})(window);
