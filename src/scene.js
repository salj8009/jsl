import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ============================================================
   Renderer · scene · camera
   ============================================================ */
const canvas = document.getElementById('stage');
const expSec = document.getElementById('experiencia');
const contactSec = document.getElementById('contacto');
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.1, 11.6);

const pmrem = new THREE.PMREMGenerator(renderer);
const envMap = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
scene.environment = envMap;
pmrem.dispose();

/* ============================================================
   Lights
   ============================================================ */
scene.add(new THREE.HemisphereLight(0xfff6ee, 0xd9d2c8, 0.7));

const key = new THREE.DirectionalLight(0xfff3e6, 1.7);
key.position.set(-3, 5, 4);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.radius = 6;
key.shadow.bias = -0.0005;
key.shadow.camera.left = -6;
key.shadow.camera.right = 6;
key.shadow.camera.top = 6;
key.shadow.camera.bottom = -6;
key.shadow.camera.near = 0.5;
key.shadow.camera.far = 22;
scene.add(key);
scene.add(key.target);

const rim = new THREE.DirectionalLight(0xfff0e6, 1.2);
rim.position.set(4, 2, -4);
scene.add(rim);

const fillLight = new THREE.PointLight(0xff9a6a, 2.2, 6);
fillLight.position.set(-3.2, 1.2, 0.6);
scene.add(fillLight);

/* ============================================================
   Materials
   ============================================================ */
const shell = new THREE.MeshPhysicalMaterial({
  color: 0xeeebe6, roughness: 0.38, metalness: 0,
  clearcoat: 0.45, clearcoatRoughness: 0.3, envMapIntensity: 0.9
});
const shellLight = new THREE.MeshPhysicalMaterial({
  color: 0xf8f6f2, roughness: 0.34, metalness: 0,
  clearcoat: 0.45, clearcoatRoughness: 0.3, envMapIntensity: 0.9
});
const joint = new THREE.MeshStandardMaterial({
  color: 0x1b1b1f, roughness: 0.55, metalness: 0.3, envMapIntensity: 0.9
});
const deep = new THREE.MeshStandardMaterial({
  color: 0x0f0f12, roughness: 0.6, metalness: 0.2, envMapIntensity: 0.7
});
const pedestalMat = new THREE.MeshStandardMaterial({
  color: 0x2a2928, roughness: 0.9, metalness: 0.05, envMapIntensity: 0.55
});

/* ---------- brand ring texture ---------- */
function makeRingTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  const grad = g.createConicGradient(0, 256, 256);
  grad.addColorStop(0.00, '#ff3d8b');
  grad.addColorStop(0.16, '#ff5a5f');
  grad.addColorStop(0.33, '#ff8a3d');
  grad.addColorStop(0.50, '#ffb347');
  grad.addColorStop(0.66, '#ff8a3d');
  grad.addColorStop(0.83, '#ff5a5f');
  grad.addColorStop(1.00, '#ff3d8b');
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}
const ringTex = makeRingTexture();
const ringMat = new THREE.MeshPhysicalMaterial({
  map: ringTex,
  emissive: 0xffffff,
  emissiveMap: ringTex,
  emissiveIntensity: 0.22,
  roughness: 0.5,
  metalness: 0,
  clearcoat: 0.35,
  clearcoatRoughness: 0.25,
  envMapIntensity: 0.9
});

/* ============================================================
   Geometry helpers
   ============================================================ */
function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function frameGeometry(outerW, outerH, outerR, innerW, innerH, innerR, depth, bevel) {
  const shape = roundedRect(outerW, outerH, outerR);
  shape.holes.push(roundedRect(innerW, innerH, innerR));
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 2,
    curveSegments: 18,
    steps: 1
  });
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  const dx = bb.max.x - bb.min.x || 1;
  const dy = bb.max.y - bb.min.y || 1;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) - bb.min.x) / dx, (pos.getY(i) - bb.min.y) / dy);
  }
  uv.needsUpdate = true;
  return geo;
}

function mesh(geo, mat, cast) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = cast !== false;
  m.receiveShadow = false;
  return m;
}

/* ============================================================
   Face canvas
   ============================================================ */
const faceCanvas = document.createElement('canvas');
faceCanvas.width = faceCanvas.height = 512;
const fx = faceCanvas.getContext('2d');
const faceTex = new THREE.CanvasTexture(faceCanvas);
faceTex.colorSpace = THREE.SRGBColorSpace;

let faceMode = 'eyes';
let prevFaceMode = 'eyes';
let faceFade = 1;
let faceDirty = true;
let blinkStart = -1;
let nextBlink = 2.6;

function drawEyes(alpha, squash) {
  fx.save();
  fx.globalAlpha = alpha;
  fx.shadowColor = '#ffffff';
  fx.shadowBlur = 18;
  fx.fillStyle = '#ffffff';
  const eyes = [[196, 262], [316, 252]];
  for (let i = 0; i < eyes.length; i++) {
    fx.save();
    fx.translate(eyes[i][0], eyes[i][1]);
    fx.scale(1, squash);
    fx.beginPath();
    fx.ellipse(0, 0, 30, 38, 0, 0, Math.PI * 2);
    fx.fill();
    fx.restore();
  }
  fx.restore();
}

function drawQuote(alpha) {
  fx.save();
  fx.globalAlpha = alpha;
  fx.shadowColor = '#ffffff';
  fx.shadowBlur = 18;
  fx.fillStyle = '#ffffff';
  fx.font = '560px "Arial Black", "Arial Bold", Arial, sans-serif';
  fx.textAlign = 'center';
  fx.textBaseline = 'middle';
  fx.fillText('\u201C', 256, 330);
  fx.restore();
}

function paintFace(squash) {
  fx.clearRect(0, 0, 512, 512);
  fx.fillStyle = '#000000';
  fx.fillRect(0, 0, 512, 512);
  if (prevFaceMode !== faceMode && faceFade < 1) {
    if (prevFaceMode === 'eyes') drawEyes(1, 1);
    else drawQuote(1);
  }
  if (faceMode === 'eyes') drawEyes(prevFaceMode !== faceMode ? faceFade : 1, squash);
  else drawQuote(prevFaceMode !== faceMode ? faceFade : 1);
  faceTex.needsUpdate = true;
  faceDirty = false;
}

function setFaceMode(mode) {
  if (mode === faceMode) return;
  prevFaceMode = faceMode;
  faceMode = mode;
  faceFade = 0;
  faceDirty = true;
}

/* ============================================================
   Robot
   ============================================================ */
const robot = new THREE.Group();
scene.add(robot);

/* ---------- head ---------- */
const head = new THREE.Group();
head.position.y = 0.78;
robot.add(head);

const skull = mesh(new RoundedBoxGeometry(1.5, 1.42, 1.3, 6, 0.2), shell);
skull.position.set(0, 0.78, 0);
head.add(skull);

const backBlock = mesh(new RoundedBoxGeometry(1.28, 1.14, 0.9, 4, 0.16), deep);
backBlock.position.set(0, 0.78, -0.5);
head.add(backBlock);

/* circuit bars on the back / top */
let seed = 7;
function rnd() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}
for (let i = 0; i < 26; i++) {
  const w = 0.018 + rnd() * 0.035;
  const h = 0.06 + rnd() * 0.24;
  const bar = mesh(new THREE.BoxGeometry(w, h, 0.02), deep, false);
  bar.position.set(-0.55 + rnd() * 1.1, 0.32 + rnd() * 0.9, -0.955);
  head.add(bar);
}
for (let i = 0; i < 6; i++) {
  const bar = mesh(new THREE.BoxGeometry(0.03, 0.02, 0.08 + rnd() * 0.2), deep, false);
  bar.position.set(-0.5 + rnd() * 1.0, 1.38, -0.55 + rnd() * 0.55);
  head.add(bar);
}

const faceRing = mesh(frameGeometry(1.5, 1.44, 0.3, 1.08, 1.02, 0.2, 0.1, 0.03), ringMat);
faceRing.geometry.translate(0, 0.78, 0.58);
head.add(faceRing);

const bezel = mesh(frameGeometry(1.16, 1.1, 0.24, 0.94, 0.88, 0.17, 0.05, 0.02), shellLight);
bezel.geometry.translate(0, 0.78, 0.63);
head.add(bezel);

/* screen */
const screenGeo = new THREE.ShapeGeometry(roundedRect(0.9, 0.84, 0.14), 24);
{
  screenGeo.computeBoundingBox();
  const bb = screenGeo.boundingBox;
  const pos = screenGeo.attributes.position;
  const uv = screenGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) - bb.min.x) / (bb.max.x - bb.min.x),
      (pos.getY(i) - bb.min.y) / (bb.max.y - bb.min.y));
  }
  uv.needsUpdate = true;
}
const screenMat = new THREE.MeshPhysicalMaterial({
  color: 0x050506,
  roughness: 0.16,
  metalness: 0,
  clearcoat: 1,
  clearcoatRoughness: 0.04,
  emissive: 0xffffff,
  emissiveMap: faceTex,
  emissiveIntensity: 1.6
});
const screen = mesh(screenGeo, screenMat, false);
screen.position.set(0, 0.78, 0.665);
head.add(screen);

/* ears */
const earGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 28);
[-1, 1].forEach(function (side) {
  const ear = mesh(earGeo, shell);
  ear.rotation.z = Math.PI / 2;
  ear.position.set(side * 0.78, 0.78, 0);
  head.add(ear);
  const cap = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 24), joint);
  cap.rotation.z = Math.PI / 2;
  cap.position.set(side * 0.84, 0.78, 0);
  head.add(cap);
});

/* right ear keeps its cap only; no exterior cable (it read as a mouth from the hero angle) */

/* ---------- neck ---------- */
const neck = mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.2, 24), joint);
neck.position.set(0, 0.92, 0);
robot.add(neck);

/* ---------- torso ---------- */
const torso = mesh(new RoundedBoxGeometry(1.22, 1.12, 0.92, 6, 0.24), shell);
torso.position.set(0, 0.32, 0);
robot.add(torso);

const chestSlab = mesh(new RoundedBoxGeometry(1.04, 0.18, 0.86, 4, 0.08), shellLight);
chestSlab.position.set(0, 0.78, 0.03);
robot.add(chestSlab);

const ledColors = [0xff8a3d, 0xff5a5f, 0xff3d8b];
[-0.2, 0, 0.2].forEach(function (x, i) {
  const ledMat = new THREE.MeshStandardMaterial({
    color: ledColors[i], emissive: ledColors[i], emissiveIntensity: 2.2,
    roughness: 0.4, metalness: 0
  });
  const led = mesh(new THREE.BoxGeometry(0.075, 0.05, 0.03), ledMat, false);
  led.position.set(x, 0.6, 0.47);
  robot.add(led);
});

[-0.22, 0.22].forEach(function (x) {
  const slot = mesh(new THREE.BoxGeometry(0.12, 0.34, 0.04), deep, false);
  slot.position.set(x, 0.2, 0.46);
  robot.add(slot);
  const lip = mesh(new THREE.TorusGeometry(0.1, 0.02, 8, 18, Math.PI), deep, false);
  lip.position.set(x, 0.37, 0.47);
  robot.add(lip);
});

const pelvis = mesh(new RoundedBoxGeometry(0.95, 0.22, 0.72, 4, 0.1), deep);
pelvis.position.set(0, -0.26, 0);
robot.add(pelvis);

/* ---------- arms ---------- */
const arms = [];
function buildArm(side) {
  const arm = new THREE.Group();
  arm.position.set(side * 0.68, 0.72, 0);
  arm.rotation.z = side * 0.16;

  const shoulder = mesh(new THREE.SphereGeometry(0.16, 20, 16), joint);
  arm.add(shoulder);

  const upper = mesh(new RoundedBoxGeometry(0.26, 0.42, 0.3, 4, 0.1), shell);
  upper.position.set(0, -0.3, 0);
  arm.add(upper);

  const elbow = mesh(new THREE.SphereGeometry(0.13, 18, 14), joint);
  elbow.position.set(0, -0.54, 0);
  arm.add(elbow);

  const fore = new THREE.Group();
  fore.position.set(0, -0.54, 0);
  fore.rotation.x = -0.35;
  arm.add(fore);

  const foreMesh = mesh(new RoundedBoxGeometry(0.24, 0.44, 0.28, 4, 0.09), shell);
  foreMesh.position.set(0, -0.24, 0);
  fore.add(foreMesh);

  const hand = mesh(new RoundedBoxGeometry(0.26, 0.22, 0.3, 4, 0.08), shellLight);
  hand.position.set(0, -0.5, 0.02);
  fore.add(hand);

  const thumb = mesh(new RoundedBoxGeometry(0.1, 0.16, 0.12, 4, 0.04), shellLight);
  thumb.position.set(side * -0.14, -0.46, 0.08);
  fore.add(thumb);

  robot.add(arm);
  arms.push({ group: arm, fore: fore, side: side });
}
buildArm(-1);
buildArm(1);

/* ---------- legs ---------- */
function buildLeg(side) {
  const hip = mesh(new THREE.SphereGeometry(0.15, 18, 14), joint);
  hip.position.set(side * 0.3, -0.4, 0);
  robot.add(hip);

  const leg = mesh(new RoundedBoxGeometry(0.38, 0.62, 0.44, 4, 0.12), shell);
  leg.position.set(side * 0.3, -0.78, 0);
  robot.add(leg);

  const ankle = mesh(new THREE.SphereGeometry(0.12, 16, 12), joint);
  ankle.position.set(side * 0.3, -1.1, 0);
  robot.add(ankle);

  const foot = mesh(new RoundedBoxGeometry(0.5, 0.24, 0.68, 4, 0.09), shellLight);
  foot.position.set(side * 0.3, -1.3, 0.05);
  robot.add(foot);
}
buildLeg(-1);
buildLeg(1);

/* ---------- pedestal ---------- */
const pedestal = mesh(new THREE.BoxGeometry(1.7, 1.6, 1.7), pedestalMat);
pedestal.position.set(0, -2.22, 0);
pedestal.receiveShadow = true;
robot.add(pedestal);

/* ============================================================
   Motion
   ============================================================ */
const STATES = [
  { z: 11.6, y: 1.1, ly: 0.55, yaw: -0.42, hy: -0.6, hp: 0.16, hr: 0.22 },
  { z: 6.9, y: 1.95, ly: 1.72, yaw: -0.2, hy: -0.06, hp: 0.04, hr: 0 },
  { z: 6.9, y: 1.95, ly: 1.72, yaw: -0.2, hy: -0.06, hp: 0.04, hr: 0 }
];

let targetP = 0;
let p = 0;
let pointerX = 0;
let pointerY = 0;
let px = 0;
let py = 0;
let mobile = window.innerWidth < 900;

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function readScroll() {
  const y = window.scrollY || window.pageYOffset;
  const top1 = expSec.getBoundingClientRect().top + y;
  const top2 = contactSec.getBoundingClientRect().top + y;
  let v;
  if (y <= top1) {
    v = top1 > 0 ? y / top1 : 0;
  } else if (y <= top2) {
    v = 1 + (y - top1) / Math.max(1, top2 - top1);
  } else {
    v = 2;
  }
  targetP = Math.min(2, Math.max(0, v));
}

window.addEventListener('scroll', readScroll, { passive: true });
readScroll();

window.addEventListener('pointermove', function (e) {
  pointerX = (e.clientX / window.innerWidth) * 2 - 1;
  pointerY = (e.clientY / window.innerHeight) * 2 - 1;
}, { passive: true });

function onResize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  mobile = w < 900;
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  readScroll();
}
window.addEventListener('resize', onResize);

const clock = new THREE.Clock();
let elapsed = 0;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  p += (targetP - p) * 0.08;
  px += (pointerX - px) * 0.06;
  py += (pointerY - py) * 0.06;

  const low = Math.min(1, Math.floor(p));
  const f = easeInOutCubic(Math.min(1, Math.max(0, p - low)));
  const A = STATES[low];
  const B = STATES[Math.min(2, low + 1)];
  const z = A.z + (B.z - A.z) * f;
  const y = A.y + (B.y - A.y) * f;
  const ly = A.ly + (B.ly - A.ly) * f;
  const yaw = A.yaw + (B.yaw - A.yaw) * f;
  const hy = A.hy + (B.hy - A.hy) * f;
  const hp = A.hp + (B.hp - A.hp) * f;
  const hr = A.hr + (B.hr - A.hr) * f;

  camera.position.set(px * 0.25, y - py * 0.1, z * (mobile ? 1.25 : 1));
  camera.lookAt(0, ly, 0);

  robot.position.y = Math.sin(elapsed * 1.4) * 0.02;
  robot.rotation.y = yaw + px * 0.12;

  head.rotation.y = hy + px * 0.45;
  head.rotation.x = hp + py * 0.18 + Math.sin(elapsed * 0.9) * 0.02;
  head.rotation.z = hr + Math.sin(elapsed * 0.7) * 0.02;

  for (let i = 0; i < arms.length; i++) {
    const a = arms[i];
    a.group.rotation.x = Math.sin(elapsed * 1.4 + a.side) * 0.05;
    a.fore.rotation.x = -0.35 + Math.sin(elapsed * 1.4 + a.side) * 0.06;
  }

  /* face */
  setFaceMode(p > 1.55 ? 'quote' : 'eyes');

  if (blinkStart < 0 && elapsed > nextBlink) blinkStart = elapsed;
  let squash = 1;
  if (blinkStart >= 0) {
    const k = (elapsed - blinkStart) / 0.18;
    squash = k < 0.5 ? 1 - (k * 2) * 0.9 : 0.1 + ((k - 0.5) * 2) * 0.9;
    if (k >= 1) {
      blinkStart = -1;
      nextBlink = elapsed + 2.5 + Math.random() * 3;
      squash = 1;
    }
    faceDirty = true;
  }
  if (faceFade < 1) {
    faceFade = Math.min(1, faceFade + 0.05);
    faceDirty = true;
  }
  if (faceDirty) paintFace(squash);

  renderer.render(scene, camera);
}

paintFace(1);
onResize();
animate();
