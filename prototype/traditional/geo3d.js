// Procedural low-poly geometric primitives for 3Blue1Brown-style economic space
// visuals (replaces heavy Blender plaster GLB meshes). Every geometry is
// { pos: Float32Array, nrm: Float32Array, idx: Uint32Array }, +Y up.

const TAU = Math.PI * 2;

function builder() {
  const pos = [];
  const nrm = [];
  const idx = [];
  return {
    v(p, n) {
      pos.push(p[0], p[1], p[2]);
      nrm.push(n[0], n[1], n[2]);
      return pos.length / 3 - 1;
    },
    tri(a, b, c) { idx.push(a, b, c); },
    quad(a, b, c, d) { idx.push(a, b, c, a, c, d); },
    flatTri(p0, p1, p2) {
      const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
      const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
      const n = norm([uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]);
      const a = this.v(p0, n), b = this.v(p1, n), c = this.v(p2, n);
      this.tri(a, b, c);
    },
    flatQuad(p0, p1, p2, p3) {
      const ux = p1[0] - p0[0], uy = p1[1] - p0[1], uz = p1[2] - p0[2];
      const vx = p2[0] - p0[0], vy = p2[1] - p0[1], vz = p2[2] - p0[2];
      const n = norm([uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]);
      const a = this.v(p0, n), b = this.v(p1, n), c = this.v(p2, n), d = this.v(p3, n);
      this.quad(a, b, c, d);
    },
    done: () => ({ pos: new Float32Array(pos), nrm: new Float32Array(nrm), idx: new Uint32Array(idx) }),
  };
}

const norm = (a) => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};

// Faceted prism / frustum from y0 to y0 + h with `sides` faces.
export function prism(sides = 6, r0 = 0.4, r1 = 0.4, h = 0.6, y0 = 0, rot = 0) {
  const B = builder();
  const pt = (r, y, i) => {
    const a = rot + (i / sides) * TAU;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  };
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    B.flatQuad(pt(r0, y0, i), pt(r1, y0 + h, i), pt(r1, y0 + h, j), pt(r0, y0, j));
  }
  const cBot = B.v([0, y0, 0], [0, -1, 0]);
  const cTop = B.v([0, y0 + h, 0], [0, 1, 0]);
  const bot = Array.from({ length: sides }, (_, i) => B.v(pt(r0, y0, i), [0, -1, 0]));
  const top = Array.from({ length: sides }, (_, i) => B.v(pt(r1, y0 + h, i), [0, 1, 0]));
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    B.tri(cBot, bot[i], bot[j]);
    B.tri(cTop, top[j], top[i]);
  }
  return B.done();
}

// Faceted diamond / bipyramid hovering cleanly above y0.
export function bipyramid(sides = 6, r = 0.35, hBot = 0.28, hTop = 0.52, y0 = 0.08, rot = 0) {
  const B = builder();
  const mid = y0 + hBot;
  const bot = [0, y0, 0];
  const top = [0, mid + hTop, 0];
  const ring = Array.from({ length: sides }, (_, i) => {
    const a = rot + (i / sides) * TAU;
    return [r * Math.cos(a), mid, r * Math.sin(a)];
  });
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    B.flatTri(ring[i], top, ring[j]);
    B.flatTri(ring[j], bot, ring[i]);
  }
  return B.done();
}

// Crisp flat architectural ring / collar from y0 to y0 + h.
export function ring(rOut = 0.48, rIn = 0.36, h = 0.05, seg = 16, y0 = 0.01) {
  const B = builder();
  const pt = (r, y, i) => {
    const a = (i / seg) * TAU;
    return [r * Math.cos(a), y, r * Math.sin(a)];
  };
  for (let i = 0; i < seg; i++) {
    const j = (i + 1) % seg;
    B.flatQuad(pt(rOut, y0, i), pt(rOut, y0 + h, i), pt(rOut, y0 + h, j), pt(rOut, y0, j));
    B.flatQuad(pt(rIn, y0, j), pt(rIn, y0 + h, j), pt(rIn, y0 + h, i), pt(rIn, y0, i));
    B.flatQuad(pt(rOut, y0 + h, i), pt(rIn, y0 + h, i), pt(rIn, y0 + h, j), pt(rOut, y0 + h, j));
    B.flatQuad(pt(rIn, y0, i), pt(rOut, y0, i), pt(rOut, y0, j), pt(rIn, y0, j));
  }
  return B.done();
}

export function cylinder(r = 1, h = 1, seg = 16, caps = [true, true]) {
  return prism(seg, r, r, h, 0, 0);
}

export function box(w = 1, h = 1, d = 1, ox = 0, oy = 0, oz = 0) {
  const B = builder();
  const x0 = ox - w / 2, x1 = ox + w / 2;
  const y0 = oy, y1 = oy + h;
  const z0 = oz - d / 2, z1 = oz + d / 2;
  const faces = [
    [[0, 1, 0], [[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]]],
    [[0, -1, 0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]],
    [[1, 0, 0], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]],
    [[-1, 0, 0], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]],
    [[0, 0, 1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]],
    [[0, 0, -1], [[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]]],
  ];
  for (const [n, q] of faces) {
    const ids = q.map((p) => B.v(p, n));
    B.quad(...ids);
  }
  return B.done();
}

export function merge(...geos) {
  let nPos = 0, nIdx = 0;
  for (const g of geos) { nPos += g.pos.length; nIdx += g.idx.length; }
  const pos = new Float32Array(nPos);
  const nrm = new Float32Array(nPos);
  const idx = new Uint32Array(nIdx);
  let po = 0, io = 0, vo = 0;
  for (const g of geos) {
    pos.set(g.pos, po);
    nrm.set(g.nrm, po);
    for (let i = 0; i < g.idx.length; i++) idx[io + i] = g.idx[i] + vo;
    po += g.pos.length;
    io += g.idx.length;
    vo += g.pos.length / 3;
  }
  return { pos, nrm, idx };
}
