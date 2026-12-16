import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const TAU = Math.PI * 2,
  lerp = (a, b, t) => a + (b - a) * t,
  ease = (t) => t * t * (3 - 2 * t);
const ring = (ro, ri, holes = []) => {
  const s = new THREE.Shape();
  s.absarc(0, 0, ro, 0, TAU, false);
  const add = (x, y, r) => {
    const p = new THREE.Path();
    p.absarc(x, y, r, 0, TAU, true);
    s.holes.push(p);
  };
  add(0, 0, ri);
  holes.forEach((h) => add(...h));
  return s;
};
const around = (n, r, hr, off = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = off + (i / n) * TAU;
    return [Math.cos(a) * r, Math.sin(a) * r, hr];
  });
const ext = (shape, depth, bev = 0.006) =>
  new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bev,
    bevelThickness: bev,
    bevelSegments: 2,
    curveSegments: 32,
  });

// Procedural, vented and drilled brake disc with raised hat. Returns null when WebGL is unavailable.
export function createBrakeScene(canvas, { state, onFail } = {}) {
  const small = innerWidth <= 860,
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
  } catch {
    return null;
  }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !small;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(),
    pm = new THREE.PMREMGenerator(renderer),
    envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  const mat = (c, r) =>
    new THREE.MeshStandardMaterial({ color: c, metalness: 1, roughness: r });
  const rotor = mat(0xb4bbc2, 0.3),
    hatM = mat(0x7a828a, 0.5),
    vaneM = mat(0x4f565d, 0.65);
  hatM.side = THREE.DoubleSide;
  const disc = new THREE.Group(),
    spin = new THREE.Group();
  disc.add(spin);
  scene.add(disc);
  const put = (g, m, z) => {
    const o = new THREE.Mesh(g, m);
    o.position.z = z;
    o.castShadow = o.receiveShadow = true;
    spin.add(o);
    return o;
  };
  const plate = ext(
    ring(1, 0.5, [
      ...around(36, 0.78, 0.03),
      ...around(36, 0.89, 0.022, 0.0873),
    ]),
    0.07,
  );
  put(plate, rotor, 0.06);
  put(plate, rotor, -0.13); // two friction plates, drilled
  const vg = new THREE.BoxGeometry(0.46, 0.025, 0.12),
    vanes = new THREE.InstancedMesh(vg, vaneM, 40),
    m4 = new THREE.Matrix4();
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * TAU;
    m4.compose(
      new THREE.Vector3(Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0),
      new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), a),
      new THREE.Vector3(1, 1, 1),
    );
    vanes.setMatrixAt(i, m4);
  }
  spin.add(vanes); // ventilation vanes between plates
  const wall = new THREE.CylinderGeometry(0.5, 0.5, 0.26, 64, 1, true).rotateX(
    Math.PI / 2,
  );
  put(wall, hatM, 0.16); // raised hat wall
  put(ext(ring(0.52, 0.16, around(5, 0.32, 0.055)), 0.05), hatM, 0.29); // hat top: center opening + 5 bolt holes
  put(ext(ring(0.22, 0.16), 0.05), rotor, 0.34); // raised center collar
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12).rotateX(-Math.PI / 2),
    new THREE.ShadowMaterial({ opacity: 0.45 }),
  );
  ground.position.y = -1.25;
  ground.receiveShadow = true;
  scene.add(ground);
  const key = new THREE.SpotLight(0xffffff, 90, 14, 0.55, 0.6, 1.2);
  key.castShadow = !small;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  scene.add(key, key.target);
  const rim = new THREE.PointLight(0xff6b35, 10, 12);
  rim.position.set(2.6, 0.6, -2.2);
  scene.add(rim, new THREE.HemisphereLight(0x9db0a8, 0x0e1513, 0.35));
  // interaction: drag or arrow keys
  let tx = 0,
    ty = 0,
    cx = 0,
    cy = 0,
    drag = false,
    lx = 0,
    ly = 0;
  const down = (e) => {
    drag = true;
    lx = e.clientX;
    ly = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const move = (e) => {
    if (!drag) return;
    ty += (e.clientX - lx) * 0.008;
    tx = Math.max(-0.8, Math.min(0.8, tx + (e.clientY - ly) * 0.006));
    lx = e.clientX;
    ly = e.clientY;
  };
  const up = () => {
    drag = false;
    canvas.style.cursor = "grab";
  };
  const keys = (e) => {
    const k = {
      ArrowLeft: [0, -0.2],
      ArrowRight: [0, 0.2],
      ArrowUp: [-0.15, 0],
      ArrowDown: [0.15, 0],
    }[e.key];
    if (k) {
      e.preventDefault();
      tx = Math.max(-0.8, Math.min(0.8, tx + k[0]));
      ty += k[1];
    }
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("keydown", keys);
  const lost = (e) => {
    e.preventDefault();
    onFail?.();
  };
  canvas.addEventListener("webglcontextlost", lost);
  // resize
  const box = canvas.parentElement,
    size = () => {
      const w = box.clientWidth,
        h = box.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
  const ro = new ResizeObserver(size);
  ro.observe(box);
  size();
  const labels = [...box.querySelectorAll(".lbl[data-a]")].map((el) => ({
    el,
    v: new THREE.Vector3(...el.dataset.a.split(",").map(Number)),
  }));
  let raf = 0,
    t0 = performance.now(),
    idle = 0,
    visible = true;
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - t0) / 1000, 0.1);
    t0 = now;
    const p = state?.p || 0,
      e = ease(p);
    if (!reduced && !drag) idle += dt * 0.12;
    cx += (tx - cx) * 0.1;
    cy += (ty - cy) * 0.1;
    disc.rotation.set(
      0.12 + lerp(0, 0.25, e) + cx,
      -0.55 + lerp(0, 1.0, e) + cy,
      0,
    );
    spin.rotation.z = e * 0.8 + idle;
    cam.position.set(lerp(0, 0.3, e), lerp(0.3, 0.1, e), lerp(5.6, 2.9, e));
    cam.lookAt(0, 0, 0);
    key.position.set(lerp(-4, 4, p), 3.2, 3);
    key.target.position.set(0, 0, 0);
    rim.intensity = lerp(6, 16, e);
    renderer.render(scene, cam);
    const w = box.clientWidth,
      h = box.clientHeight;
    labels.forEach(({ el, v }) => {
      const q = spin.localToWorld(v.clone()).project(cam);
      el.style.transform = `translate(${(q.x * 0.5 + 0.5) * w + 50}px,${(-q.y * 0.5 + 0.5) * h}px)`;
    });
  };
  const run = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    },
    stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    visible ? ((t0 = performance.now()), run()) : stop();
  });
  io.observe(canvas);
  run();
  return {
    dispose() {
      stop();
      io.disconnect();
      ro.disconnect();
      [
        "pointerdown",
        "pointermove",
        "pointerup",
        "pointercancel",
        "keydown",
        "webglcontextlost",
      ].forEach((n, i) =>
        canvas.removeEventListener(n, [down, move, up, up, keys, lost][i]),
      );
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose?.();
      });
      envTex.dispose();
      pm.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
