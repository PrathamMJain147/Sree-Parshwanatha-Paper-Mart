import * as THREE from 'three';
import { SHOP } from '../config/shop.js';

const INK = 'rgba(38, 20, 6, 0.82)';
const FONT = '"Space Grotesk", Arial, sans-serif';

/** Draws onto a new canvas and wraps it as an sRGB texture. */
export function canvasTexture(renderer, width, height, draw, assets) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext('2d'), width, height, assets);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

/** Procedural kraft paper: mottling, fibres and faint corrugation. */
export function paintKraft(g, w, h, tone = '#c59a64') {
  g.fillStyle = tone;
  g.fillRect(0, 0, w, h);

  for (let i = 0; i < 70; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = 40 + Math.random() * 180;
    const a = Math.random() * 0.07;
    const grad = g.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, Math.random() < 0.5 ? `rgba(90,55,20,${a})` : `rgba(255,232,195,${a})`);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  }

  g.lineWidth = 1;
  for (let i = 0; i < (w * h) / 350; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const len = 2 + Math.random() * 9;
    const angle = Math.random() * Math.PI;
    g.strokeStyle = Math.random() < 0.5 ? 'rgba(80,48,18,.16)' : 'rgba(255,240,212,.14)';
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    g.stroke();
  }

  for (let x = 0; x < w; x += 9) {
    g.fillStyle = 'rgba(60,35,10,.03)';
    g.fillRect(x, 0, 4, h);
  }
}

/** All carton face prints. `emblem` is the loaded Jain emblem image (optional). */
export const PRINTS = {
  // Layout keeps clear of the top ~30% where the sealing tape runs down the face.
  front(g, w, h, { emblem } = {}) {
    paintKraft(g, w, h);
    if (emblem) {
      const eh = 290;
      const ew = (eh * emblem.width) / emblem.height;
      g.globalAlpha = 0.92; // printed-on-kraft look
      g.drawImage(emblem, 170, 300, ew, eh);
      g.globalAlpha = 1;
    }
    const [first, ...rest] = SHOP.name.toUpperCase().split(' ');
    const line1 = [first, rest[0]].join(' '); // SREE PARSHWANATHA
    const line2 = rest.slice(1).join(' '); // PAPER MART
    const x = 400;
    g.fillStyle = INK;
    g.textAlign = 'left';
    g.font = `700 60px ${FONT}`; // bold
    g.fillText(line1, x, 400);
    g.font = `300 64px ${FONT}`; // light
    g.letterSpacing = '4px';
    g.fillText(line2, x, 475);
    g.letterSpacing = '0px';
    g.font = `600 28px ${FONT}`;
    g.letterSpacing = '5px';
    g.fillText(SHOP.area.toUpperCase(), x, 545);
    g.letterSpacing = '0px';
    g.fillRect(x, 580, 300, 4);
  },
  back(g, w, h) {
    paintKraft(g, w, h);
    g.fillStyle = INK;
    g.strokeStyle = INK;
    g.textAlign = 'center';
    g.lineWidth = 10;
    g.strokeRect(w / 2 - 330, 200, 660, 330);
    g.font = `700 120px ${FONT}`;
    g.fillText('FRAGILE', w / 2, 385);
    g.font = `600 40px ${FONT}`;
    g.fillText('HANDLE WITH CARE', w / 2, 470);
  },
  side(g, w, h) {
    paintKraft(g, w, h);
    g.fillStyle = INK;
    g.textAlign = 'center';
    for (const x of [w / 2 - 110, w / 2 + 110]) {
      g.fillRect(x - 14, 260, 28, 170);
      g.beginPath();
      g.moveTo(x - 60, 270);
      g.lineTo(x, 180);
      g.lineTo(x + 60, 270);
      g.fill();
    }
    g.font = `700 52px ${FONT}`;
    g.fillText('THIS SIDE UP', w / 2, 530);
  },
  envelope(g, w, h) {
    g.fillStyle = '#efe3c8';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(120,90,50,.35)';
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(w / 2, h * 0.55);
    g.lineTo(w, 0);
    g.stroke();
  },
};
