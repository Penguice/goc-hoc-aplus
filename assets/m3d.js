// Small 3D engine for the course: rotatable models with named parts. No library, works offline.
// One hidden WebGL canvas draws every model; the picture is then copied into ordinary 2D canvases, so a page can show
// dozens of icons without running out of WebGL contexts.
//
// Define a model:  M3D.def("hdd", { t: "Ổ cứng HDD", cam: [yaw, pitch], parts: [[name, what it does, g => {...}, options], ...] })
//   name "" = decoration (no label). options: ex [x,y,z] = offset when taken apart, spin ["y", turns/s, x, y, z], a [x,y,z] = label point
// Drawing calls (y is up, +z faces the viewer; x,z = centre, y = bottom unless noted; last three arguments = position):
//   g.c("red") colour · g.box(w,h,d,x,y,z) · g.slab(w,h,d,r,x,y,z) rounded corners seen from above
//   g.cyl(r,h,x,y,z,ax) · g.ring(R,r,h,x,y,z,ax) · g.cone(r1,r2,h,x,y,z,ax) · g.ball(r,x,y,z) (centre) — ax "x"/"z" starts at the
//   given x/z and grows in + direction · g.ext([[u,v]…],h,x,y,z,ax) extruded outline (ax "z": u=x v=y; "y": u=x v=z; "x": u=z v=y)
//   g.tube([[x,y,z]…],r) cable · g.txt("443",size,x,y,z,"front|back|left|right|top",colour) · g.at(x,y,z,{x,y,z degrees},fn) moved group
window.M3D = (function () {
  const defs = {}, cache = {}, PI = Math.PI, FOV = 24 * PI / 180;
  const PAL = { pap: "#f7f3e8", w: "#ffffff", g1: "#d9d6cd", g2: "#a9abb1", g3: "#757983", dk: "#4a4d57", bk: "#2d2f36", blue: "#5b8fd6", navy: "#35609f", sky: "#a9cdf0",
    cyan: "#4fb3c6", green: "#5fa676", mint: "#a8d5b5", pcb: "#2f8060", board: "#343a46", gold: "#dcb040", cop: "#cd7f45", red: "#d2604a", yel: "#efc552", org: "#e8944d",
    pur: "#9b83d3", lil: "#cdbfec", pink: "#e592ab", scr: "#dfeefa", wood: "#c9a274", sand: "#e8d7b4", skin: "#eebf9c" };
  const rgb = (c) => { c = PAL[c] || c; const n = parseInt(c.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

  // ---------- geometry ----------
  class G {
    constructor() { this.t = []; this.e = []; this.x = []; this.col = rgb("g1"); this.M = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; this.edges = true; }
    c(c) { this.col = rgb(c); return this; }
    P(p) { const m = this.M; return [m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[3], m[4] * p[0] + m[5] * p[1] + m[6] * p[2] + m[7], m[8] * p[0] + m[9] * p[1] + m[10] * p[2] + m[11]]; }
    N(n) { const m = this.M, v = [m[0] * n[0] + m[1] * n[1] + m[2] * n[2], m[4] * n[0] + m[5] * n[1] + m[6] * n[2], m[8] * n[0] + m[9] * n[1] + m[10] * n[2]], l = Math.hypot(...v) || 1; return v.map((x) => x / l); }
    tri(a, b, c, na, nb, nc) { [[a, na], [b, nb || na], [c, nc || na]].forEach(([p, n]) => this.t.push(...this.P(p), ...this.N(n), ...this.col)); }
    quad(a, b, c, d, n) { this.tri(a, b, c, n); this.tri(a, c, d, n); }
    edge(a, b) { if (this.edges) this.e.push(this.P(a), this.P(b)); }
    line(...pts) { for (let i = 1; i < pts.length; i++) this.edge(pts[i - 1], pts[i]); return this; }
    at(x, y, z, r, fn) {
      if (typeof r === "function") { fn = r; r = {}; }
      const o = this.M, [a, b, c] = [r.x || 0, r.y || 0, r.z || 0].map((d) => d * PI / 180), [ca, sa, cb, sb, cc, sc] = [Math.cos(a), Math.sin(a), Math.cos(b), Math.sin(b), Math.cos(c), Math.sin(c)], s = r.s || 1;
      const R = [cb * cc, -cb * sc, sb, sa * sb * cc + ca * sc, -sa * sb * sc + ca * cc, -sa * cb, -ca * sb * cc + sa * sc, ca * sb * sc + sa * cc, ca * cb].map((v) => v * s), n = [];
      for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) n.push(o[i * 4] * R[j] + o[i * 4 + 1] * R[3 + j] + o[i * 4 + 2] * R[6 + j]); n.push(o[i * 4] * x + o[i * 4 + 1] * y + o[i * 4 + 2] * z + o[i * 4 + 3]); }
      this.M = n; fn(this); this.M = o; return this;
    }
    box(w, h, d, x = 0, y = 0, z = 0) {
      const a = x - w / 2, b = x + w / 2, e = z - d / 2, f = z + d / 2, t = y + h;
      const p = [[a, y, e], [b, y, e], [b, y, f], [a, y, f], [a, t, e], [b, t, e], [b, t, f], [a, t, f]];
      [[0, 1, 2, 3, [0, -1, 0]], [4, 5, 6, 7, [0, 1, 0]], [3, 2, 6, 7, [0, 0, 1]], [0, 1, 5, 4, [0, 0, -1]], [0, 3, 7, 4, [-1, 0, 0]], [1, 2, 6, 5, [1, 0, 0]]].forEach(([i, j, k, l, n]) => this.quad(p[i], p[j], p[k], p[l], n));
      [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]].forEach(([i, j]) => this.edge(p[i], p[j]));
      return this;
    }
    map(ax, x, y, z) { return ax === "z" ? [(u, v, t) => [x + u, y + v, z + t], (u, v, t) => [u, v, t]] : ax === "x" ? [(u, v, t) => [x + t, y + v, z + u], (u, v, t) => [t, v, u]] : [(u, v, t) => [x + u, y + t, z + v], (u, v, t) => [u, t, v]]; }
    ext(pts, h, x = 0, y = 0, z = 0, ax = "z") {
      const [m, mn] = this.map(ax, x, y, z), n = pts.length;
      let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % n]; area += p[0] * q[1] - q[0] * p[1]; });
      if (area < 0) pts = [...pts].reverse();
      ears(pts).forEach(([a, b, c]) => { this.tri(m(...pts[a], h), m(...pts[b], h), m(...pts[c], h), mn(0, 0, 1)); this.tri(m(...pts[a], 0), m(...pts[b], 0), m(...pts[c], 0), mn(0, 0, -1)); });
      const nr = pts.map((p, i) => { const q = pts[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; });
      const soft = nr.map((v, i) => { const u = nr[(i + n - 1) % n]; return v[0] * u[0] + v[1] * u[1] > .8; });          // corner i between side i-1 and i
      const mix = (i, j) => [nr[i][0] + nr[j][0], nr[i][1] + nr[j][1]];
      pts.forEach((p, i) => {
        const j = (i + 1) % n, q = pts[j], a = soft[i] ? mix(i, (i + n - 1) % n) : nr[i], b = soft[j] ? mix(i, j) : nr[i], A = mn(a[0], a[1], 0), B = mn(b[0], b[1], 0);
        this.tri(m(...p, 0), m(...q, 0), m(...q, h), A, B, B); this.tri(m(...p, 0), m(...q, h), m(...p, h), A, B, A);
        this.edge(m(...p, 0), m(...q, 0)); this.edge(m(...p, h), m(...q, h)); if (!soft[i]) this.edge(m(...p, 0), m(...p, h));
      });
      return this;
    }
    slab(w, h, d, r, x = 0, y = 0, z = 0, ax = "y") { return this.ext(rrect(w, d, r), h, x, y, z, ax); }
    lathe(pf, x = 0, y = 0, z = 0, ax = "y", smooth = false, seg = 28) {
      const [m, mn] = this.map(ax, x, y, z), cs = Array.from({ length: seg + 1 }, (_, i) => [Math.cos(i / seg * 2 * PI), Math.sin(i / seg * 2 * PI)]);
      const sn = pf.slice(1).map((q, i) => { const p = pf[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [(q[1] - p[1]) / l, (p[0] - q[0]) / l]; });
      for (let i = 0; i < sn.length; i++) {
        const p = pf[i], q = pf[i + 1], n0 = smooth && i ? [sn[i][0] + sn[i - 1][0], sn[i][1] + sn[i - 1][1]] : sn[i], n1 = smooth && i < sn.length - 1 ? [sn[i][0] + sn[i + 1][0], sn[i][1] + sn[i + 1][1]] : sn[i];
        for (let k = 0; k < seg; k++) {
          const [a, b] = [cs[k], cs[k + 1]], v = (r, c) => m(r[0] * c[0], r[0] * c[1], r[1]), w = (nn, c) => mn(nn[0] * c[0], nn[0] * c[1], nn[1]);
          this.tri(v(p, a), v(p, b), v(q, b), w(n0, a), w(n0, b), w(n1, b)); this.tri(v(p, a), v(q, b), v(q, a), w(n0, a), w(n1, b), w(n1, a));
          if (!smooth && q[0] > .001 && i < sn.length) this.edge(v(q, a), v(q, b));
          if (!smooth && !i && p[0] > .001) this.edge(v(p, a), v(p, b));
        }
      }
      return this;
    }
    cyl(r, h, x, y, z, ax) { return this.lathe([[0, 0], [r, 0], [r, h], [0, h]], x, y, z, ax, false, r > .5 ? 36 : 20); }
    cone(r1, r2, h, x, y, z, ax) { return this.lathe([[0, 0], [r1, 0], [r2, h], [0, h]], x, y, z, ax, false, 24); }
    ring(R, r, h, x, y, z, ax) { return this.lathe([[r, 0], [R, 0], [R, h], [r, h], [r, 0]], x, y, z, ax, false, R > .5 ? 36 : 20); }
    ball(r, x = 0, y = 0, z = 0, sy = 1) { return this.lathe(Array.from({ length: 11 }, (_, i) => { const a = -PI / 2 + i / 10 * PI; return [r * Math.cos(a), r * sy * Math.sin(a)]; }), x, y, z, "y", true, 20); }
    tube(pts, r, seg = 8) {
      if (pts.length > 2) { const o = [], q = [pts[0], ...pts, pts[pts.length - 1]]; for (let i = 1; i < q.length - 2; i++) for (let k = 0; k < 7; k++) { const t = k / 7, [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]]; o.push([0, 1, 2].map((j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } o.push(pts[pts.length - 1]); pts = o; }
      let up = null, prev = null;
      pts.forEach((p, i) => {
        const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = norm(sub(b, a));
        if (!up) up = Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
        const s = norm(cross(d, up)); up = cross(s, d);
        const ring = Array.from({ length: seg }, (_, k) => { const w = k / seg * 2 * PI, n = [0, 1, 2].map((j) => s[j] * Math.cos(w) + up[j] * Math.sin(w)); return [[0, 1, 2].map((j) => p[j] + n[j] * r), n]; });
        if (prev) ring.forEach((q, k) => { const k2 = (k + 1) % seg; this.tri(prev[k][0], prev[k2][0], ring[k2][0], prev[k][1], prev[k2][1], ring[k2][1]); this.tri(prev[k][0], ring[k2][0], q[0], prev[k][1], ring[k2][1], q[1]); });
        if (!i || i === pts.length - 1) for (let k = 1; k < seg - 1; k++) this.tri(ring[0][0], ring[k][0], ring[k + 1][0], i ? d : d.map((v) => -v));
        prev = ring;
      });
      return this;
    }
    txt(s, size, x, y, z, face = "front", col = "bk") {
      const F = { front: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], back: [[-1, 0, 0], [0, 1, 0], [0, 0, -1]], left: [[0, 0, 1], [0, 1, 0], [-1, 0, 0]], right: [[0, 0, -1], [0, 1, 0], [1, 0, 0]], top: [[1, 0, 0], [0, 0, -1], [0, 1, 0]] }[face];
      if (EN) s = I18N.tr(String(s));
      const cell = glyph(String(s)), w = size * cell.w / cell.h, o = [x, y, z].map((v, i) => v + F[2][i] * .006), q = (a, b) => this.P([0, 1, 2].map((i) => o[i] + F[0][i] * a * w / 2 + F[1][i] * b * size / 2));
      const c = rgb(col), v = [[q(-1, -1), 0, 1], [q(1, -1), 1, 1], [q(1, 1), 1, 0], [q(-1, 1), 0, 0]];
      [0, 1, 2, 0, 2, 3].forEach((i) => { const [p, u, t] = v[i]; this.x.push(...p, cell.x + u * cell.w, cell.y + t * cell.h, ...c); });
      return this;
    }
  }
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
  function rrect(w, d, r) { const o = []; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sz, q]) => { for (let i = 0; i <= 5; i++) { const a = (q + i / 5) * PI / 2; o.push([sx * (w / 2 - r) + r * Math.cos(a), sz * (d / 2 - r) + r * Math.sin(a)]); } }); return o; }
  function ears(p) {
    const ix = p.map((_, i) => i), out = [], cr = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    let guard = 0;
    while (ix.length > 3 && guard++ < 2000) {
      let cut = false;
      for (let i = 0; i < ix.length; i++) {
        const a = ix[(i + ix.length - 1) % ix.length], b = ix[i], c = ix[(i + 1) % ix.length];
        if (cr(p[a], p[b], p[c]) <= 1e-9) continue;
        if (ix.some((k) => k !== a && k !== b && k !== c && cr(p[a], p[b], p[k]) >= 0 && cr(p[b], p[c], p[k]) >= 0 && cr(p[c], p[a], p[k]) >= 0)) continue;
        out.push([a, b, c]); ix.splice(i, 1); cut = true; break;
      }
      if (!cut) ix.splice(0, 1);
    }
    if (ix.length === 3) out.push([...ix]);
    return out;
  }

  // ---------- text atlas ----------
  const AT = 2048, atlas = document.createElement("canvas"); atlas.width = atlas.height = AT;
  const actx = atlas.getContext("2d"), cells = {}; let ax = 0, ay = 0, atlasDirty = true;
  const FONT = '700 46px "Be Vietnam Pro", "Segoe UI", sans-serif';
  function glyph(s) {
    if (cells[s]) return cells[s];
    actx.font = FONT;
    const w = Math.min(AT, Math.ceil(actx.measureText(s).width) + 12), h = 64;
    if (ax + w > AT) { ax = 0; ay += h; }
    if (ay + h > AT) { ax = ay = 0; }                        // atlas full: start over (older cells get redrawn on demand)
    actx.clearRect(ax, ay, w, h); actx.fillStyle = "#fff"; actx.textAlign = "center"; actx.textBaseline = "middle"; actx.fillText(s, ax + w / 2, ay + h / 2 + 2);
    const c = cells[s] = { x: ax / AT, y: ay / AT, w: w / AT, h: h / AT }; ax += w; atlasDirty = true;
    return c;
  }

  // ---------- WebGL ----------
  const cv = document.createElement("canvas"); cv.width = cv.height = 64;
  let gl = null, pr = {}, tex = null, epoch = 0;
  function initGL() {
    gl = cv.getContext("webgl", { antialias: true, alpha: true, stencil: true, premultipliedAlpha: true });
    if (!gl) return false;
    const prog = (vs, fs) => {
      const p = gl.createProgram();
      [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const o = gl.createShader(k); gl.shaderSource(o, "precision highp float;" + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
      gl.linkProgram(p);
      const r = { p, u: {}, a: {} };
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; r.u[n] = gl.getUniformLocation(p, n); }
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i++) { const n = gl.getActiveAttrib(p, i).name; r.a[n] = gl.getAttribLocation(p, n); }
      return r;
    };
    pr.fill = prog("attribute vec3 p,n,c;uniform mat4 m,vp;uniform vec3 L;varying vec3 col;varying float li;void main(){vec3 N=normalize(mat3(m[0].xyz,m[1].xyz,m[2].xyz)*n);float d=max(dot(N,L),0.);li=.60+.40*d+.10*max(N.y,0.);col=c;gl_Position=vp*m*vec4(p,1.);}",
      "varying vec3 col;varying float li;uniform vec4 tint,hl;uniform vec4 bg;uniform float al;void main(){vec3 c=mix(col,tint.rgb,tint.a)*li;c=mix(c,hl.rgb,hl.a);c=mix(c,bg.rgb,bg.a);gl_FragColor=vec4(c*al,al);}");
    pr.edge = prog("attribute vec3 a,b;attribute vec2 s;uniform mat4 m,vp;uniform vec3 v;void main(){vec4 A=vp*m*vec4(a,1.),B=vp*m*vec4(b,1.);vec2 d=(B.xy/B.w-A.xy/A.w)*v.xy;d=length(d)>.0001?normalize(d):vec2(1.,0.);vec4 q=mix(A,B,s.x);q.xy+=(vec2(-d.y,d.x)*s.y+d*(s.x*2.-1.)*.5)*v.z/v.xy*q.w;q.z-=.0009*q.w;gl_Position=q;}",
      "uniform vec4 ink;void main(){gl_FragColor=vec4(ink.rgb*ink.a,ink.a);}");
    pr.text = prog("attribute vec3 p,c;attribute vec2 t;uniform mat4 m,vp;varying vec2 uv;varying vec3 col;void main(){uv=t;col=c;gl_Position=vp*m*vec4(p,1.);gl_Position.z-=.0006*gl_Position.w;}",
      "uniform sampler2D x;uniform vec4 bg;varying vec2 uv;varying vec3 col;void main(){float a=texture2D(x,uv).a;if(a<.05)discard;gl_FragColor=vec4(mix(col,bg.rgb,bg.a)*a,a);}");
    pr.shad = prog("attribute vec3 p;uniform mat4 m,vp;uniform vec3 L;uniform float g;void main(){vec4 q=m*vec4(p,1.);float k=max(q.y-g,0.)/L.y;q.xyz-=L*k;q.y=g;gl_Position=vp*q;}", "uniform float al;void main(){gl_FragColor=vec4(0.,0.,0.,al);}");
    tex = gl.createTexture(); atlasDirty = true; epoch++;
    return true;
  }
  cv.addEventListener("webglcontextlost", (e) => { e.preventDefault(); gl = null; });
  cv.addEventListener("webglcontextrestored", () => { gl = null; Object.values(cache).forEach((c) => { c.epoch = -1; }); all.forEach((v) => { v.dirty = true; }); kick(); });

  function compile(id) {
    if (cache[id]) return cache[id];
    const d = resolve(id); if (!d) return null;
    const parts = d.parts.map(([name, desc, fn, o = {}]) => {
      const g = new G(); fn(g);
      const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
      for (let i = 0; i < g.t.length; i += 9) for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], g.t[i + j]); hi[j] = Math.max(hi[j], g.t[i + j]); }
      return { name, desc, o, t: new Float32Array(g.t), e: g.e, x: new Float32Array(g.x), lo, hi, c: o.a || lo.map((v, j) => (v + hi[j]) / 2), ex: o.ex || [0, 0, 0] };
    });
    const bb = (k) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; parts.forEach((p) => { if (p.t.length) for (let j = 0; j < 3; j++) { lo[j] = Math.min(lo[j], p.lo[j] + p.ex[j] * k); hi[j] = Math.max(hi[j], p.hi[j] + p.ex[j] * k); } }); return [lo, hi]; };
    const m = { id, d, parts, b0: bb(0), b1: bb(1), epoch: -1, apart: parts.some((p) => p.o.ex) };
    // the plate every object stands on
    const [lo, hi] = m.b0, w = hi[0] - lo[0], dp = hi[2] - lo[2], s = Math.max(w, dp, (hi[1] - lo[1]) * .55), pad = s * .22, g = new G();
    m.size = s; m.th = s * .05;
    g.slab(Math.max(w + pad, s * .7), m.th, Math.max(dp + pad, s * .7), s * .09, (lo[0] + hi[0]) / 2, lo[1] - m.th, (lo[2] + hi[2]) / 2);
    m.plate = { t: new Float32Array(g.t), e: g.e, x: new Float32Array(0), ex: [0, 0, 0], o: {} };
    m.pw = Math.max(w + pad, s * .7); m.pd = Math.max(dp + pad, s * .7);
    return (cache[id] = m);
  }
  function upload(m) {
    if (m.epoch === epoch) return;
    const buf = (a) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); return b; };
    [...m.parts, m.plate].forEach((p) => {
      p.bt = buf(p.t); p.nt = p.t.length / 9;
      const E = new Float32Array(p.e.length / 2 * 48); let k = 0;
      for (let i = 0; i < p.e.length; i += 2) for (const [s, q] of [[0, -1], [1, -1], [1, 1], [0, -1], [1, 1], [0, 1]]) { E.set(p.e[i], k); E.set(p.e[i + 1], k + 3); E[k + 6] = s; E[k + 7] = q; k += 8; }
      p.be = buf(E); p.ne = E.length / 8; p.bx = buf(p.x); p.nx = p.x.length / 8;
    });
    m.epoch = epoch;
  }
  const mul = (a, b) => { const o = new Array(16).fill(0); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
  const trans = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const rotM = (ax, a) => { const c = Math.cos(a), s = Math.sin(a); return ax === "x" ? [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1] : ax === "y" ? [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1] : [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
  function camera(m, v) {
    const k = v.ex || 0, L = (i, j) => m["b" + 0][i][j] * (1 - k) + m.b1[i][j] * k, lo = [0, 1, 2].map((j) => L(0, j)), hi = [0, 1, 2].map((j) => L(1, j));
    if (v.plate !== false) lo[1] -= m.th;
    const c = lo.map((x, j) => (x + hi[j]) / 2), w = Math.max(hi[0] - lo[0], v.plate !== false ? m.pw : 0), d = Math.max(hi[2] - lo[2], v.plate !== false ? m.pd : 0), h = hi[1] - lo[1];
    const hw = Math.hypot(w, d) / 2 * .97, p = Math.abs(v.pitch), hh = h / 2 * Math.cos(p) + hw * Math.sin(p), tf = Math.tan(FOV / 2), pad = v.pad || [1, 1];
    const dist = (Math.max(hh / (tf * pad[1]), hw / (tf * pad[0] * v.W / v.H)) + hw * .8) / (v.zoom || 1), n = Math.max(dist * .12, dist - hw * 1.25 - h), f = dist + hw * 2 + h * 1.5;
    const F = 1 / tf, proj = [F * v.H / v.W, 0, 0, 0, 0, F, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0];
    return mul(proj, mul(trans(0, 0, -dist), mul(rotM("x", v.pitch), mul(rotM("y", v.yaw), trans(-c[0], -c[1], -c[2])))));
  }
  const partM = (p, v) => {
    const k = v.ex || 0, T = trans(p.ex[0] * k, p.ex[1] * k, p.ex[2] * k), s = p.o.spin;
    if (!s) return T;
    const [a, sp, x = 0, y = 0, z = 0] = s;
    return mul(T, mul(trans(x, y, z), mul(rotM(a, (v.time || 0) * sp * 2 * PI), trans(-x, -y, -z))));
  };
  const project = (vp, p, W, H) => { const w = vp[3] * p[0] + vp[7] * p[1] + vp[11] * p[2] + vp[15]; return [((vp[0] * p[0] + vp[4] * p[1] + vp[8] * p[2] + vp[12]) / w * .5 + .5) * W, (.5 - (vp[1] * p[0] + vp[5] * p[1] + vp[9] * p[2] + vp[13]) / w * .5) * H, w]; };

  let TH = null;
  function theme() {
    if (TH) return TH;
    const dark = document.documentElement.dataset.theme === "dark";
    return (TH = dark ? { bg: rgb("#1f1e1b"), plate: rgb("#4a4740"), ink: [.05, .05, .05, .95], hl: rgb("#ffb35c"), sh: .38 } : { bg: rgb("#f6efe1"), plate: rgb("#fbf7ec"), ink: [.13, .12, .1, .95], hl: rgb("#ff9d3c"), sh: .16 });
  }
  function draw(id, v, ctx) {
    if (!gl && !initGL()) return null;
    const m = compile(id); if (!m) return null;
    upload(m);
    const { W, H } = v, th = theme();
    if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
    if (atlasDirty) { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); atlasDirty = false; }
    gl.viewport(0, 0, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0); gl.clearStencil(0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const vp = camera(m, v), cy = Math.cos(-v.yaw), sy = Math.sin(-v.yaw), l0 = norm([-.42, .86, .5]), L = [l0[0] * cy + l0[2] * sy, l0[1], -l0[0] * sy + l0[2] * cy];
    const use = (P, b, st, at) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); at.forEach(([n, s, o]) => { if (P.a[n] == null) return; gl.enableVertexAttribArray(P.a[n]); gl.vertexAttribPointer(P.a[n], s, gl.FLOAT, false, st * 4, o * 4); }); };
    const go = (P) => { for (let i = 0; i < 4; i++) gl.disableVertexAttribArray(i); gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.vp, false, vp); };
    const list = m.parts.filter((p) => p.t.length || p.x.length), hot = v.hot == null ? -1 : v.hot, sel = v.sel == null ? -1 : v.sel;
    const ms = new Map(list.map((p) => [p, partM(p, v)])), I = trans(0, 0, 0);
    const dimOf = (p) => (sel >= 0 && m.parts[sel] !== p ? .62 : 0);
    // plate, its shadow, then the object's shadow on the plate
    if (v.plate !== false) {
      const g0 = m.b0[0][1];
      go(pr.shad); gl.disable(gl.DEPTH_TEST); gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.EQUAL, 0, 255); gl.stencilOp(gl.KEEP, gl.KEEP, gl.INCR);
      gl.uniform3fv(pr.shad.u.L, L); gl.uniform1f(pr.shad.u.al, th.sh); gl.uniform1f(pr.shad.u.g, g0 - m.th * 2.6);
      use(pr.shad, m.plate.bt, 9, [["p", 3, 0]]); gl.uniformMatrix4fv(pr.shad.u.m, false, I); gl.drawArrays(gl.TRIANGLES, 0, m.plate.nt);
      gl.disable(gl.STENCIL_TEST); gl.enable(gl.DEPTH_TEST);
      go(pr.fill); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
      gl.uniform3fv(pr.fill.u.L, L); gl.uniform4f(pr.fill.u.tint, ...(v.plateCol ? rgb(v.plateCol) : th.plate), 1); gl.uniform4f(pr.fill.u.hl, 0, 0, 0, 0); gl.uniform4f(pr.fill.u.bg, 0, 0, 0, 0); gl.uniform1f(pr.fill.u.al, 1); gl.uniformMatrix4fv(pr.fill.u.m, false, I);
      use(pr.fill, m.plate.bt, 9, [["p", 3, 0], ["n", 3, 3], ["c", 3, 6]]); gl.drawArrays(gl.TRIANGLES, 0, m.plate.nt);
      go(pr.shad); gl.clear(gl.STENCIL_BUFFER_BIT); gl.enable(gl.STENCIL_TEST); gl.depthMask(false); gl.uniform3fv(pr.shad.u.L, L); gl.uniform1f(pr.shad.u.al, th.sh); gl.uniform1f(pr.shad.u.g, g0 + m.size * .003);
      list.forEach((p) => { if (p.o.al || p.o.nosh) return; use(pr.shad, p.bt, 9, [["p", 3, 0]]); gl.uniformMatrix4fv(pr.shad.u.m, false, ms.get(p)); gl.drawArrays(gl.TRIANGLES, 0, p.nt); });
      gl.disable(gl.STENCIL_TEST); gl.depthMask(true);
    }
    const fill = (p) => {
      const i = m.parts.indexOf(p), h = i === sel ? .16 : i === hot ? .4 : 0;
      gl.uniform4f(pr.fill.u.hl, ...th.hl, h); gl.uniform4f(pr.fill.u.bg, ...th.bg, dimOf(p)); gl.uniform1f(pr.fill.u.al, p.o.al && i !== sel ? p.o.al : 1); gl.uniformMatrix4fv(pr.fill.u.m, false, ms.get(p));
      use(pr.fill, p.bt, 9, [["p", 3, 0], ["n", 3, 3], ["c", 3, 6]]); gl.drawArrays(gl.TRIANGLES, 0, p.nt);
    };
    const setFill = () => { go(pr.fill); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2); gl.uniform3fv(pr.fill.u.L, L); gl.uniform4f(pr.fill.u.tint, 0, 0, 0, 0); };
    setFill(); list.filter((p) => !p.o.al).forEach(fill);
    go(pr.edge); gl.disable(gl.POLYGON_OFFSET_FILL); gl.uniform3f(pr.edge.u.v, W, H, (v.lw || 1.5) * (v.dpr || 1));
    [...(v.plate !== false ? [m.plate] : []), ...list].forEach((p) => { if (!p.ne) return; gl.uniform4f(pr.edge.u.ink, th.ink[0], th.ink[1], th.ink[2], dimOf(p) && p !== m.plate ? .28 : th.ink[3]); gl.uniformMatrix4fv(pr.edge.u.m, false, ms.get(p) || I); use(pr.edge, p.be, 8, [["a", 3, 0], ["b", 3, 3], ["s", 2, 6]]); gl.drawArrays(gl.TRIANGLES, 0, p.ne); });
    if (list.some((p) => p.nx)) { go(pr.text); gl.bindTexture(gl.TEXTURE_2D, tex); list.forEach((p) => { if (!p.nx) return; gl.uniform4f(pr.text.u.bg, ...th.bg, dimOf(p)); gl.uniformMatrix4fv(pr.text.u.m, false, ms.get(p)); use(pr.text, p.bx, 8, [["p", 3, 0], ["t", 2, 3], ["c", 3, 5]]); gl.drawArrays(gl.TRIANGLES, 0, p.nx); }); }
    const glass = list.filter((p) => p.o.al); if (glass.length) { setFill(); gl.depthMask(false); glass.forEach(fill); gl.depthMask(true); }
    ctx.clearRect(0, 0, W, H); ctx.drawImage(cv, 0, cv.height - H, W, H, 0, 0, W, H);
    return vp;
  }
  function pick(m, vp, v, x, y) {      // which named part is under the pointer
    let best = -1, bz = 1e9;
    m.parts.forEach((p, i) => {
      const k = v.ex || 0, t = p.t, q = [0, 0, 0], s = [];
      for (let a = 0; a < t.length; a += 27) {
        for (let j = 0; j < 3; j++) { q[0] = t[a + j * 9] + p.ex[0] * k; q[1] = t[a + j * 9 + 1] + p.ex[1] * k; q[2] = t[a + j * 9 + 2] + p.ex[2] * k; s[j] = project(vp, q, v.W, v.H); }
        const [A, B, C] = s, d = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(d) < 1e-6) continue;
        const u = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / d, w = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / d;
        if (u < 0 || w < 0 || u + w > 1) continue;
        const z = u * A[2] + w * B[2] + (1 - u - w) * C[2]; if (z < bz) { bz = z; best = i; }
      }
    });
    return best >= 0 && m.parts[best].name ? best : -1;
  }

  // ---------- models by name; "tag:TEXT" builds a labelled block on the fly ----------
  const EN = window.I18N && I18N.EN;
  // English site: names are translated, p[3].vi keeps the original because data-map.js refers to parts by it
  function def(id, d) { if (EN && d) { d.t = I18N.tr(d.t); d.parts = d.parts.map((p) => [I18N.tr(p[0]), I18N.tr(p[1]), p[2], { ...(p[3] || {}), vi: p[0] }]); } defs[id] = d; }
  function resolve(id) {
    if (defs[id]) return defs[id];
    if (id.startsWith("tag:")) {
      const [t, col] = id.slice(4).split("|"), rows = t.length > 9 && / /.test(t) ? t.split(" ").reduce((a, w) => { const l = a[a.length - 1]; if (l && (l + " " + w).length <= 9) a[a.length - 1] += " " + w; else a.push(w); return a; }, []).slice(0, 3) : [t.slice(0, 14)];
      const n = Math.max(...rows.map((r) => r.length)), s = Math.min(.5, 2.4 / n);
      return (defs[id] = { t, cam: [-28, 24], parts: [["", "", (g) => { g.c(col || "sand").slab(1.8, 1.15, .7, .12, 0, 0, 0); rows.forEach((r, i) => g.txt(r, s, 0, .58 + ((rows.length - 1) / 2 - i) * s * .82, .35)); }]] });
    }
    return null;
  }

  // ---------- on-screen canvases ----------
  const all = new Set(); let raf = 0, last = 0;
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  function loop(t) {
    raf = 0; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; let more = false;
    all.forEach((v) => { if (!v.canvas.isConnected) { return; } if (!v.on) return; if (v.step && v.step(dt)) { v.dirty = true; more = true; } if (v.dirty) { v.dirty = false; v.paint(); } });
    if (more) kick();
  }
  const io = new IntersectionObserver((l) => l.forEach((e) => { const v = e.target.__v; if (!v) return; v.on = e.isIntersecting; if (!v.on && v.leave) v.leave(); if (v.on) { v.dirty = true; kick(); } }), { rootMargin: "80px" });
  const ro = new ResizeObserver((l) => l.forEach((e) => { const v = e.target.__v; if (v) { v.size(); v.dirty = true; kick(); } }));
  let ready = false; const pending = [];
  Promise.race([document.fonts ? document.fonts.load(FONT.replace("46px", "20px"), "Aâ").catch(() => 0) : 0, new Promise((r) => setTimeout(r, 1500))]).then(() => { ready = true; pending.splice(0).forEach((f) => f()); });
  const whenReady = (f) => (ready ? f() : pending.push(f));

  function surface(canvas, v) {
    v.canvas = canvas; v.ctx = canvas.getContext("2d"); canvas.__v = v; v.dpr = Math.min(2, devicePixelRatio || 1);
    v.size = () => { const r = canvas.getBoundingClientRect(); v.cssW = r.width; v.cssH = r.height; v.W = Math.max(2, Math.round(r.width * v.dpr)); v.H = Math.max(2, Math.round(r.height * v.dpr)); if (canvas.width !== v.W || canvas.height !== v.H) { canvas.width = v.W; canvas.height = v.H; } };
    whenReady(() => { v.size(); all.add(v); io.observe(canvas); ro.observe(canvas); });
    return v;
  }
  const start = (id) => { const d = resolve(id); const c = (d && d.cam) || [-32, 26]; return [c[0] * PI / 180, c[1] * PI / 180]; };

  // a small picture of a model; turns while its button is hovered
  function icon(canvas, id) {
    const [y0, p0] = start(id), v = { yaw: y0, pitch: Math.max(p0, .3), lw: 1.1, time: 0 };
    v.paint = () => draw(id, v, v.ctx);
    v.step = (dt) => { if (v.hover && !calm()) { v.yaw += dt * 1.6; v.time += dt; return true; } const d = y0 - ((v.yaw - y0 + PI) % (2 * PI) - PI + y0); if (Math.abs(d) > .01) { v.yaw = y0 - d * (1 - Math.min(1, dt * 9)); return true; } return false; };
    v.setHover = (h) => { v.hover = h; kick(); };
    return surface(canvas, v);
  }

  // the big stage: drag to turn, named parts with callouts
  function view(box, opt = {}) {
    box.classList.add("m3-stage");
    box.innerHTML = '<canvas class="m3-cv" tabindex="0" role="img"></canvas><svg class="m3-ln" aria-hidden="true"></svg><div class="m3-lb"></div><button type="button" class="m3-free" aria-pressed="false">✋ Xoay tự do</button>';
    const canvas = box.querySelector("canvas"), svg = box.querySelector("svg"), lb = box.querySelector(".m3-lb");
    const v = { yaw: 0, pitch: .4, zoom: 1, ex: 0, exTo: 0, time: 0, hot: -1, sel: -1, idle: true, pos: [], side: [] };
    let id = null, m = null, vp = null, labels = [], base = [0, 0], tz = 1, sway = 0, goal = null;
    const wide = () => v.cssW >= 560, own = () => !!(m && m.d.self);   // self: the blocks carry their own words, so names appear only on hover
    v.paint = () => { if (!id) return; v.pad = labels.length && wide() && !v.quiz && !own() ? [Math.max(.5, 1 - 330 / v.cssW), .92] : [.96, .92]; vp = draw(id, v, v.ctx); if (!vp) { box.classList.add("no-gl"); return; } place(); };
    v.step = (dt) => {
      let busy = false;
      if (v.idle && !calm()) { sway += dt; v.yaw = base[0] + Math.sin(sway * .55) * .42; busy = true; }
      if (goal && !v.idle) { const dy = goal[0] - v.yaw, dp = goal[1] - v.pitch; if (Math.abs(dy) + Math.abs(dp) > .004) { const f = Math.min(1, dt * 7); v.yaw += dy * f; v.pitch += dp * f; busy = true; } else goal = null; }
      if (Math.abs(v.exTo - v.ex) > .002) { v.ex += (v.exTo - v.ex) * Math.min(1, dt * 6); busy = true; } else v.ex = v.exTo;
      if (Math.abs(tz - v.zoom) > .002) { v.zoom += (tz - v.zoom) * Math.min(1, dt * 9); busy = true; }
      if (m && m.parts.some((p) => p.o.spin) && !calm()) { v.time += dt; busy = true; }
      if (v.settle) { v.settle = false; busy = true; }
      return busy;
    };
    surface(canvas, v);
    // callouts: names in two columns beside the object (wide stage) or numbers on the object (phone)
    function place() {
      if (!labels.length) { svg.innerHTML = ""; return; }
      const w = v.cssW, h = v.cssH, big = wide() && !v.quiz && !own(), k = v.ex; let out = "";
      const pt = labels.map((l) => { const p = m.parts[l.i], q = project(vp, p.c.map((c, j) => c + p.ex[j] * k), w, h); return [q[0], q[1]]; });
      if (own()) {
        labels.forEach((l, n) => { const p = m.parts[l.i], q = project(vp, [p.c[0] + p.ex[0] * k, p.hi[1] + p.ex[1] * k, p.c[2] + p.ex[2] * k], w, h); l.el.style.transform = `translate(${Math.max(6, Math.min(w - l.w - 6, q[0] - l.w / 2)).toFixed(1)}px,${Math.max(6, q[1] - l.h - 8).toFixed(1)}px)`; });
      } else if (big) {
        labels.forEach((l, n) => { const s = v.side[n], x = pt[n][0] - w / 2; if (s == null || (s < 0 ? x > 46 : x < -46)) v.side[n] = x < 0 ? -1 : 1; });
        for (const s of [-1, 1]) { const mine = labels.map((_, n) => n).filter((n) => v.side[n] === s), cap = Math.ceil(labels.length / 2) + 1; if (mine.length > cap) mine.sort((a, b) => Math.abs(pt[a][0] - w / 2) - Math.abs(pt[b][0] - w / 2)).slice(0, mine.length - cap).forEach((n) => { v.side[n] = -s; }); }
        for (const s of [-1, 1]) {
          const mine = labels.map((_, n) => n).filter((n) => v.side[n] === s).sort((a, b) => pt[a][1] - pt[b][1]), hs = mine.map((n) => labels[n].h + 7), tot = hs.reduce((a, b) => a + b, 0);
          let y = Math.max(8, Math.min(h - tot - 8, (mine.length ? pt[mine[0]][1] : 0) - hs[0] / 2)); const ys = mine.map((n, j) => { y = Math.max(y, Math.min(pt[n][1] - hs[j] / 2, h - 8 - hs.slice(j).reduce((a, b) => a + b, 0))); const r = y; y += hs[j]; return r; });
          mine.forEach((n, j) => {
            const l = labels[n], tx = s < 0 ? 10 : w - 10 - l.w, ty = ys[j], o = v.pos[n]; if (!o || calm()) v.pos[n] = [tx, ty]; else { o[0] += (tx - o[0]) * .22; o[1] += (ty - o[1]) * .22; if (Math.abs(tx - o[0]) + Math.abs(ty - o[1]) > .6) { v.settle = true; kick(); } }
            const [X, Y] = v.pos[n]; l.el.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`;
            const ex = s < 0 ? X + l.w : X, ey = Y + l.h / 2, on = l.i === v.sel || l.i === v.hot; out += `<polyline class="${on ? "on" : ""}" points="${ex.toFixed(1)},${ey.toFixed(1)} ${(ex - s * -14).toFixed(1)},${ey.toFixed(1)} ${pt[n][0].toFixed(1)},${pt[n][1].toFixed(1)}"/><circle class="${on ? "on" : ""}" cx="${pt[n][0].toFixed(1)}" cy="${pt[n][1].toFixed(1)}" r="${on ? 5 : 3.5}"/>`;
          });
        }
      } else {
        const used = []; labels.forEach((l, n) => { let [x, y] = pt[n]; for (let t = 0; t < 14 && used.some((u) => Math.hypot(u[0] - x, u[1] - y) < 25); t++) { const a = t * 2.4; x = pt[n][0] + Math.cos(a) * (12 + t * 3); y = pt[n][1] + Math.sin(a) * (12 + t * 3); } x = Math.max(14, Math.min(w - 14, x)); y = Math.max(14, Math.min(h - 14, y)); used.push([x, y]); const sel = !v.quiz && l.i === v.sel, lw = sel ? l.el.offsetWidth : 24; if (sel) y = Math.max(14, y - 28);   // the chosen number opens into its name, above the part
          l.el.style.transform = `translate(${Math.max(2, Math.min(w - lw - 2, x - 12)).toFixed(1)}px,${(y - 12).toFixed(1)}px)`; });
      }
      svg.innerHTML = out;
    }
    function build() {
      lb.innerHTML = ""; labels = []; v.pos = []; v.side = []; svg.innerHTML = "";
      box.classList.toggle("small", !wide() && !own()); box.classList.toggle("self", own()); box.classList.toggle("quiz", !!v.quiz);
      if (!m || opt.labels === false) return;
      let n = 0;
      m.parts.forEach((p, i) => { if (!p.name) return; n++; const b = document.createElement("button"); b.type = "button"; b.className = "m3-tag"; b.dataset.p = i; b.innerHTML = `<i>${n}</i><span></span>`; b.lastChild.textContent = v.quiz ? "?" : p.name; b.setAttribute("aria-label", v.quiz ? "Bộ phận " + n : p.name); lb.appendChild(b); labels.push({ i, el: b }); });
      if (labels.length < 2) { lb.innerHTML = ""; labels = []; return; }
      labels.forEach((l) => { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; });
      mark();
    }
    const mark = () => labels.forEach((l) => { l.el.classList.toggle("on", l.i === v.sel); l.el.classList.toggle("hot", l.i === v.hot); });
    const redraw = () => { v.dirty = true; kick(); };
    const oldSize = v.size; let wasWide = null;
    v.size = () => { oldSize(); if (wasWide !== wide()) { wasWide = wide(); build(); } };

    // Fingers: a swipe that starts up or down scrolls the page and never turns the model; one that starts sideways turns it and holds the page.
    // The "free" button holds the page for every direction. A mouse always turns.
    let drag = null, free = false; const ptrs = new Map(), bFree = box.querySelector(".m3-free");
    const setFree = (on) => { free = on; box.classList.toggle("free", on); bFree.setAttribute("aria-pressed", on); bFree.textContent = on ? "✓ Xong" : "✋ Xoay tự do"; };
    bFree.addEventListener("click", () => setFree(!free)); v.leave = () => { if (free) setFree(false); };
    box.addEventListener("touchmove", (e) => { if (e.cancelable && drag && (free || drag.turn || ptrs.size > 1)) e.preventDefault(); }, { passive: false });
    box.addEventListener("pointerdown", (e) => {
      const touch = e.pointerType === "touch"; if (e.target.closest(".m3-free") || (!touch && e.target !== canvas)) return;
      ptrs.set(e.pointerId, [e.clientX, e.clientY]); if (e.target === canvas) canvas.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, y: e.clientY, yaw: v.yaw, pitch: v.pitch, moved: 0, z: tz, d: null, turn: !touch, scroll: false }; if (!touch) { v.idle = false; goal = null; }
    });
    box.addEventListener("pointermove", (e) => {
      if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, [e.clientX, e.clientY]);
      if (drag && !drag.turn && ptrs.size === 1) {
        const dx = Math.abs(e.clientX - drag.x), dy = Math.abs(e.clientY - drag.y); drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
        if (drag.scroll || drag.moved < 6) return;
        if (!free && dx <= dy) { drag.scroll = true; return; }
        Object.assign(drag, { turn: true, x: e.clientX, y: e.clientY, yaw: v.yaw, pitch: v.pitch }); v.idle = false; goal = null;
      }
      if (drag && ptrs.size === 2) { v.idle = false; const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (!drag.d) drag.d = d; tz = Math.max(.7, Math.min(3, drag.z * d / drag.d)); drag.moved = 99; return redraw(); }
      if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved = Math.max(drag.moved, Math.hypot(dx, dy)); v.yaw = drag.yaw + dx * .0095; v.pitch = Math.max(-.6, Math.min(1.5, drag.pitch + dy * .0085)); return redraw(); }
      if (e.pointerType === "mouse" && e.target === canvas && m && vp) { const r = canvas.getBoundingClientRect(), h = pick(m, vp, v, (e.clientX - r.left) * v.dpr, (e.clientY - r.top) * v.dpr); if (h !== v.hot) { v.hot = h; canvas.style.cursor = h >= 0 ? "pointer" : "grab"; mark(); redraw(); } }
    });
    const up = (e) => { ptrs.delete(e.pointerId); if (drag && drag.moved < 6 && e.type === "pointerup" && e.target === canvas && m && vp) { const r = canvas.getBoundingClientRect(), h = pick(m, vp, v, (e.clientX - r.left) * v.dpr, (e.clientY - r.top) * v.dpr); if (h >= 0) (opt.onPick || select)(h); else if (!v.quiz) { select(-1); if (opt.onPick) opt.onPick(-1); } } drag = null; };
    box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
    canvas.addEventListener("pointerleave", () => { if (v.hot >= 0) { v.hot = -1; mark(); redraw(); } });
    canvas.addEventListener("wheel", (e) => { if (!e.ctrlKey) return; e.preventDefault(); tz = Math.max(.7, Math.min(3, tz * (e.deltaY < 0 ? 1.12 : .89))); kick(); }, { passive: false });
    canvas.addEventListener("keydown", (e) => { const k = { ArrowLeft: [-.2, 0], ArrowRight: [.2, 0], ArrowUp: [0, .15], ArrowDown: [0, -.15] }[e.key]; if (!k) return; e.preventDefault(); v.idle = false; goal = [v.yaw + k[0], Math.max(-.6, Math.min(1.5, v.pitch + k[1]))]; kick(); });
    lb.addEventListener("pointerover", (e) => { const b = e.target.closest(".m3-tag"); if (b) { v.hot = +b.dataset.p; mark(); redraw(); } });
    lb.addEventListener("pointerout", () => { v.hot = -1; mark(); redraw(); });
    lb.addEventListener("click", (e) => { const b = e.target.closest(".m3-tag"); if (b) (opt.onPick || select)(+b.dataset.p); });

    function select(i) { v.sel = i; if (i >= 0) v.idle = false; mark(); redraw(); }
    function load(nid) {
      id = nid; v.sel = v.hot = -1; v.ex = v.exTo = 0; v.zoom = .82; tz = 1; sway = 0; v.idle = true; goal = null; v.quiz = false;
      [v.yaw, v.pitch] = start(id); base = [v.yaw, v.pitch];
      whenReady(() => { if (id !== nid) return; m = compile(id); canvas.setAttribute("aria-label", "Mô hình 3D: " + ((m && m.d.t) || id) + ". Kéo để xoay."); if (v.cssW == null) v.size(); build(); redraw(); });
      const d = resolve(id); return { parts: d ? d.parts.map((p, i) => ({ i, name: p[0], desc: p[1] })).filter((p) => p.name) : [], apart: !!(d && d.parts.some((p) => p[3] && p[3].ex)) };
    }
    return { load, select, el: box, state: v,
      explode: (on) => { v.exTo = on ? 1 : 0; kick(); }, zoom: (f) => { tz = Math.max(.7, Math.min(3, tz * f)); kick(); },
      reset: () => { v.idle = true; goal = null; tz = 1; [v.yaw, v.pitch] = base; sway = 0; select(-1); v.idle = true; kick(); },
      quiz: (on) => { v.quiz = on; v.sel = -1; build(); redraw(); } };
  }
  const refresh = () => { TH = null; all.forEach((v) => { v.dirty = true; }); kick(); };
  document.addEventListener("aplus:theme", refresh);
  return { def, has: (id) => !!resolve(id), get: resolve, icon, view, refresh, defs, compile, PAL };
})();
