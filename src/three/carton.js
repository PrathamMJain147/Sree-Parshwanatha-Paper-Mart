import * as THREE from 'three';
import { canvasTexture, paintKraft, PRINTS } from './textures.js';

// Carton dimensions (world units)
export const W = 2.2;
export const H = 1.45;
export const D = 1.6;
const T = 0.035; // board thickness
const FLAP = D / 2;
const TAPE_W = 0.46;

const kraftMaterial = (map) =>
  new THREE.MeshStandardMaterial({ map, roughness: 0.9, metalness: 0, bumpMap: map, bumpScale: 0.35 });

export function createMaterials(renderer, assets = {}) {
  const tex = (w, h, draw) => canvasTexture(renderer, w, h, draw, assets);
  return {
    plain: kraftMaterial(tex(512, 512, (g, w, h) => paintKraft(g, w, h))),
    inner: kraftMaterial(tex(512, 512, (g, w, h) => paintKraft(g, w, h, '#ad8150'))),
    front: kraftMaterial(tex(1100, 750, PRINTS.front)),
    back: kraftMaterial(tex(1100, 750, PRINTS.back)),
    side: kraftMaterial(tex(800, 750, PRINTS.side)),
    envelope: new THREE.MeshStandardMaterial({ map: tex(512, 360, PRINTS.envelope), roughness: 0.85 }),
    foam: new THREE.MeshStandardMaterial({ color: 0xf1efe8, roughness: 0.95 }),
    tape: new THREE.MeshPhysicalMaterial({
      color: 0xdca43c,
      roughness: 0.28,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.93,
    }),
  };
}

/** A board panel; `faces` overrides materials per side: px nx py ny pz nz. */
function panel(m, w, h, d, faces = {}) {
  const order = ['px', 'nx', 'py', 'ny', 'pz', 'nz'];
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(w, h, d),
    order.map((f) => faces[f] || m.plain),
  );
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/**
 * Builds an open-top carton with hinged flaps, contents and tape.
 * Returns the group plus setters to animate it.
 */
export function createCarton(m) {
  const group = new THREE.Group();
  const place = (mesh, x, y, z, parent = group) => {
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  // walls + base
  place(panel(m, W, T, D), 0, T / 2, 0);
  place(panel(m, W, H, T, { pz: m.front, nz: m.inner }), 0, H / 2, D / 2 - T / 2);
  place(panel(m, W, H, T, { nz: m.back, pz: m.inner }), 0, H / 2, -D / 2 + T / 2);
  place(panel(m, T, H, D - 2 * T, { nx: m.side, px: m.inner }), -W / 2 + T / 2, H / 2, 0);
  place(panel(m, T, H, D - 2 * T, { px: m.side, nx: m.inner }), W / 2 - T / 2, H / 2, 0);

  // flaps: pivot sits on the hinge, flap mesh is offset inward
  const flap = (pivotPos, size, offset, axis, sign, openTurns) => {
    const pivot = new THREE.Group();
    pivot.position.set(...pivotPos);
    place(panel(m, ...size, { py: m.plain, ny: m.inner }), offset[0], T / 2, offset[1], pivot);
    group.add(pivot);
    return { pivot, axis, sign, open: openTurns * Math.PI };
  };
  const sideFlaps = [
    flap([-W / 2, H, 0], [FLAP, T, D - 0.02], [FLAP / 2, 0], 'z', 1, 0.78),
    flap([W / 2, H, 0], [FLAP, T, D - 0.02], [-FLAP / 2, 0], 'z', -1, 0.74),
  ];
  const longFlaps = [
    flap([0, H + T, D / 2], [W, T, FLAP], [0, -FLAP / 2], 'x', 1, 0.7),
    flap([0, H + T, -D / 2], [W, T, FLAP], [0, FLAP / 2], 'x', -1, 0.64),
  ];

  // contents
  const foam = place(new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.34, D * 0.82), m.foam), 0, H - 0.3, 0);
  foam.castShadow = true;
  const envelope = place(new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 0.012), m.envelope), 0.25, H, -0.15);
  envelope.rotation.set(0.18, 0.35, -0.12);
  envelope.castShadow = true;

  // tape: top strip grows front → back, side strips grow downward
  const topLen = D + 0.03;
  const tapeTop = place(
    new THREE.Mesh(new THREE.BoxGeometry(TAPE_W, 0.006, topLen).translate(0, 0, -topLen / 2), m.tape),
    0, H + 2 * T + 0.004, D / 2 + 0.015,
  );
  const sideTape = (z) =>
    place(new THREE.Mesh(new THREE.BoxGeometry(TAPE_W, 0.42, 0.006).translate(0, -0.21, 0), m.tape), 0, H + 2 * T, z);
  const tapeSides = [sideTape(D / 2 + 0.004), sideTape(-D / 2 - 0.004)];

  const setFlap = (f, openAmount) => {
    f.pivot.rotation[f.axis] = f.sign * f.open * openAmount;
  };

  return {
    group,
    /** 1 = fully open, 0 = closed */
    setFlaps(sideOpen, longOpen) {
      sideFlaps.forEach((f) => setFlap(f, sideOpen));
      longFlaps.forEach((f) => setFlap(f, longOpen));
    },
    /** 0..1 progress of each tape strip */
    setTape(top, sides) {
      tapeTop.visible = top > 0.001;
      tapeTop.scale.z = Math.max(0.001, top);
      tapeSides.forEach((t) => {
        t.visible = sides > 0.001;
        t.scale.y = Math.max(0.001, sides);
      });
    },
    /** 0 = sticking out of the box, 1 = sunk inside */
    setEnvelopeSink(amount) {
      envelope.position.y = H + 0.05 - amount * 0.55;
      envelope.visible = amount < 0.98;
    },
  };
}

/** Small taped carton used as floating decoration. */
export function createMiniCarton(m, size) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(new THREE.BoxGeometry(size * 1.4, size, size), m.plain));
  group.add(new THREE.Mesh(new THREE.BoxGeometry(size * 0.22, size * 1.006, size * 1.006), m.tape));
  return group;
}
