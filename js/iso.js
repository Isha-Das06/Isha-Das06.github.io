/* ============================================================
   iso.js — tiny 2:1 isometric helper.

   Coordinate system (right-handed, origin = the back corner of
   the room, on the floor):

     x  runs along the RIGHT-hand wall  -> on screen: down-right
     z  runs along the LEFT-hand wall   -> on screen: down-left
     y  is height above the floor       -> on screen: straight up

   Screen projection (classic 2:1 game iso):
     sx = x - z
     sy = (x + z) / 2 - y
   ============================================================ */
(function (global) {
  'use strict';

  var KY = 0.5;

  /* ---- projection ---------------------------------------- */

  function project(x, y, z) {
    return [x - z, (x + z) * KY - y];
  }

  /** "sx,sy" string for one 3D point (for <polygon points>). */
  function pt(x, y, z) {
    var p = project(x, y, z);
    return r(p[0]) + ',' + r(p[1]);
  }

  /** join a list of [x,y,z] into a polygon points attribute */
  function poly(list) {
    return list.map(function (q) { return pt(q[0], q[1], q[2]); }).join(' ');
  }

  function r(n) { return Math.round(n * 100) / 100; }

  /* ---- plane transforms -----------------------------------
     Each returns an SVG transform= string that lets you draw
     ordinary flat 2D SVG "inside" one of the room's planes.
     Local coords are always normal screen-ish coords: X to the
     right, Y downward.
     --------------------------------------------------------- */

  /** Vertical plane at constant z (the RIGHT wall and anything
   *  parallel to it). Local X = world x, local Y = distance DOWN
   *  from height `yTop`. */
  function planeZ(zVal, yTop) {
    return 'matrix(1,0.5,0,1,' + r(-zVal) + ',' + r(zVal * KY - yTop) + ')';
  }

  /** Vertical plane at constant x (the LEFT wall and anything
   *  parallel to it). Local X = world z, local Y = distance DOWN
   *  from height `yTop`. NOTE: this plane is mirrored, so text and
   *  asymmetric art will read backwards — keep it to shapes. */
  function planeX(xVal, yTop) {
    return 'matrix(-1,0.5,0,1,' + r(xVal) + ',' + r(xVal * KY - yTop) + ')';
  }

  /** Horizontal plane at constant y (the floor, a table top, a
   *  shelf). Local X = world x, local Y = world z. */
  function planeY(yVal) {
    return 'matrix(1,0.5,-1,0.5,0,' + r(-yVal) + ')';
  }

  /** Screen-space group anchored at a 3D point. Use for soft,
   *  organic, "billboard" art: plushies, the cat, lamp glow. */
  function at(x, y, z, extra) {
    var p = project(x, y, z);
    return '<g transform="translate(' + r(p[0]) + ',' + r(p[1]) + ')"' +
      (extra || '') + '>';
  }

  /* ---- colour ---------------------------------------------- */

  /** shade('#ff9cc4', 0.2) lightens 20%, -0.2 darkens 20% */
  function shade(hex, amt) {
    var n = parseInt(hex.slice(1), 16);
    var ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    var f = amt < 0
      ? function (v) { return v * (1 + amt); }
      : function (v) { return v + (255 - v) * amt; };
    var out = ch.map(function (v) {
      return Math.max(0, Math.min(255, Math.round(f(v))));
    });
    return '#' + ((1 << 24) | (out[0] << 16) | (out[1] << 8) | out[2])
      .toString(16).slice(1);
  }

  /* ---- primitives ------------------------------------------ */

  /**
   * An axis-aligned isometric box. Draws only the three faces a
   * viewer can actually see: the top, the +z face (which lands on
   * the LEFT of screen) and the +x face (which lands on the RIGHT).
   *
   * opts: { x,y,z, w,h,d, color, top, left, right, stroke, sw, faces }
   *   w = size along x, h = height, d = size along z
   *   faces = optional string subset of 'tlr'
   */
  function box(o) {
    var x = o.x, y = o.y, z = o.z, w = o.w, h = o.h, d = o.d;
    var base = o.color || '#ffffff';
    var cTop = o.top || shade(base, 0.15);
    var cLeft = o.left || base;
    var cRight = o.right || shade(base, -0.17);
    var faces = o.faces || 'tlr';
    var st = o.stroke === false
      ? ''
      : ' stroke="' + (o.stroke || '#6E4A5F') + '" stroke-width="' +
        (o.sw == null ? 3 : o.sw) + '" stroke-linejoin="round"';
    var s = '';
    if (faces.indexOf('r') > -1) {
      s += '<polygon points="' + poly([
        [x + w, y + h, z], [x + w, y + h, z + d],
        [x + w, y, z + d], [x + w, y, z]
      ]) + '" fill="' + cRight + '"' + st + '/>';
    }
    if (faces.indexOf('l') > -1) {
      s += '<polygon points="' + poly([
        [x, y + h, z + d], [x + w, y + h, z + d],
        [x + w, y, z + d], [x, y, z + d]
      ]) + '" fill="' + cLeft + '"' + st + '/>';
    }
    if (faces.indexOf('t') > -1) {
      s += '<polygon points="' + poly([
        [x, y + h, z], [x + w, y + h, z],
        [x + w, y + h, z + d], [x, y + h, z + d]
      ]) + '" fill="' + cTop + '"' + st + '/>';
    }
    return s;
  }

  /** Soft contact shadow on the floor under a piece of furniture. */
  function shadow(cx, cz, rx, rz, op) {
    return '<g transform="' + planeY(1) + '" opacity="' + (op || 0.16) + '">' +
      '<ellipse cx="' + cx + '" cy="' + cz + '" rx="' + rx + '" ry="' + rz +
      '" fill="#7A4E6B" filter="url(#blurSoft)"/></g>';
  }

  global.ISO = {
    project: project, pt: pt, poly: poly, r: r,
    planeX: planeX, planeY: planeY, planeZ: planeZ,
    at: at, shade: shade, box: box, shadow: shadow
  };
})(window);
