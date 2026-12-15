import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createMaterials, createCarton, createMiniCarton } from './carton.js';

const MINI_CARTONS = [
  // [x, y, z, size]
  [-3.6, 3.0, -4.2, 0.5],
  [3.6, 0.8, -1.6, 0.45],
  [2.4, 0.3, 2.6, 0.34],
  [2.8, 2.6, -3.4, 0.5],
  [-0.6, 2.9, -4.6, 0.4],
  [4.4, 2.3, 1.0, 0.3],
];

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Hero 3D scene: an open kraft carton that closes and gets taped as scroll progress goes 0 → 1.
 * Throws if WebGL is unavailable (caller keeps the static fallback).
 */
export class CartonScene {
  /**
   * @param {HTMLElement} container  element the canvas fills
   * @param {() => number} getProgress  returns hero scroll progress 0..1
   * @param {{ emblem?: HTMLImageElement }} assets  images printed on the carton
   */
  constructor(container, getProgress, assets = {}) {
    this.assets = assets;
    this.container = container;
    this.getProgress = getProgress;
    this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Phones: lower resolution + smaller shadow map to keep it smooth and battery-friendly.
    this.isMobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 760;
    this.state = { progress: 0, intro: 0, mouse: { x: 0, y: 0, tx: 0, ty: 0 }, visible: true };

    this.#initRenderer();
    this.#initScene();
    this.#bindEvents();
    this.startTime = performance.now();
    this.frame = requestAnimationFrame(this.#tick);
  }

  #initRenderer() {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.container.appendChild(renderer.domElement);
    this.renderer = renderer;
  }

  #initScene() {
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x120d09, 9, 20);
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    scene.environment = this.pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    this.camera.position.set(5.6, 4.4, 6.6);

    this.materials = createMaterials(this.renderer, this.assets);
    this.carton = createCarton(this.materials);
    scene.add(this.carton.group);

    this.minis = MINI_CARTONS.map(([x, y, z, size], i) => {
      const mini = createMiniCarton(this.materials, size);
      mini.position.set(x, y, z);
      mini.rotation.set(Math.random(), Math.random() * 3, Math.random() * 0.5);
      mini.userData = { baseY: y, speed: 0.4 + Math.random() * 0.5, phase: i * 1.7 };
      scene.add(mini);
      return mini;
    });

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.4 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const key = new THREE.DirectionalLight(0xfff0d8, 2.4);
    key.position.set(4, 8, 5);
    key.castShadow = true;
    key.shadow.mapSize.setScalar(this.isMobile ? 512 : 1024);
    Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
    key.shadow.radius = 6;
    key.shadow.bias = -0.0005;
    scene.add(key);

    const rim = new THREE.DirectionalLight(0xffa85c, 1.6);
    rim.position.set(-6, 3, -5);
    scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xfff3e0, 0x2a1a0c, 0.35));

    this.scene = scene;
  }

  #bindEvents() {
    this.onPointerMove = (e) => {
      this.state.mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      this.state.mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', this.onPointerMove);

    this.resizeObserver = new ResizeObserver(() => this.#resize());
    this.resizeObserver.observe(this.container);
    this.#resize();

    // Pause rendering when the hero is off-screen.
    this.visibilityObserver = new IntersectionObserver(([entry]) => {
      this.state.visible = entry.isIntersecting;
    });
    this.visibilityObserver.observe(this.container);
  }

  #resize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    if (!w || !h) return;
    const narrow = w < 760;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = narrow ? 44 : 32;
    // Shift the scene: right side on desktop, top on mobile (text sits on the other side).
    if (narrow) this.camera.setViewOffset(w, h, 0, h * 0.24, w, h);
    else this.camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
    this.camera.updateProjectionMatrix();
    this.carton.group.scale.setScalar(narrow ? 0.8 : 0.95);
    // On phones the text sits below the carton — hide low minis that would float over it.
    this.minis.forEach((mini) => (mini.visible = !narrow || mini.userData.baseY > 1.5));
  }

  #tick = (now) => {
    this.frame = requestAnimationFrame(this.#tick);
    if (!this.state.visible) return;

    const t = Math.max(0, (now - this.startTime) / 1000);
    this.#update(t);
    this.renderer.render(this.scene, this.camera);
  };

  #update(t) {
    const s = this.state;
    const idle = this.reduceMotion ? 0 : 1;
    s.intro = Math.min(1, t * 0.7); // time-based, so slow devices still finish the intro
    s.progress += (this.getProgress() - s.progress) * (this.reduceMotion ? 1 : 0.1);
    s.mouse.x += (s.mouse.tx - s.mouse.x) * 0.05;
    s.mouse.y += (s.mouse.ty - s.mouse.y) * 0.05;

    const p = s.progress;
    const intro = easeInOut(s.intro);
    const sideClosed = easeInOut(clamp01(p / 0.32));
    const longClosed = easeInOut(clamp01((p - 0.22) / 0.32));
    const tape = easeInOut(clamp01((p - 0.6) / 0.3));

    this.carton.setFlaps(intro * (1 - sideClosed), intro * (1 - longClosed));
    this.carton.setTape(easeInOut(clamp01(tape / 0.55)), easeInOut(clamp01((tape - 0.5) / 0.5)));
    this.carton.setEnvelopeSink(Math.max(sideClosed, 1 - intro));

    const box = this.carton.group;
    box.rotation.y = -0.5 + Math.sin(t * 0.35) * 0.12 * idle + s.mouse.x * 0.28 + p * 1.1;
    box.rotation.x = s.mouse.y * 0.06;
    box.position.y = Math.sin(t * 0.9) * 0.05 * idle - (1 - intro) * 0.6;

    for (const mini of this.minis) {
      const { baseY, speed, phase } = mini.userData;
      mini.position.y = baseY + Math.sin(t * speed + phase) * 0.18 * idle;
      mini.rotation.y += 0.002 * idle;
      mini.rotation.x += 0.001 * idle;
    }

    this.camera.position.x = 5.6 + s.mouse.x * 0.4;
    this.camera.position.y = 4.4 - s.mouse.y * 0.25 - p * 0.6;
    this.camera.lookAt(0, 0.75, 0);
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    window.removeEventListener('pointermove', this.onPointerMove);
    this.resizeObserver.disconnect();
    this.visibilityObserver.disconnect();
    this.scene.traverse((obj) => obj.geometry?.dispose());
    Object.values(this.materials).forEach((mat) => {
      mat.map?.dispose();
      mat.dispose();
    });
    this.scene.environment?.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
