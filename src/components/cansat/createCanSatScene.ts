import * as THREE from "three";

/**
 * Escena conceptual del CanSat, construïda amb primitives.
 * No carrega models de tercers ni escenes externes.
 * three és independent de React, així que no cal un segon reconciler.
 */

export type CanSatSceneController = {
  setReducedMotion: (value: boolean) => void;
  setVisible: (value: boolean) => void;
  dispose: () => void;
};

type CreateOptions = {
  reducedMotion: boolean;
  mobile: boolean;
};

const CAN_RADIUS = 0.42;
const CAN_HEIGHT = 1.18;
const CANOPY_RADIUS = 0.58;
const OPEN_RIM_Y = 1.16;
const PACKED_RIM_Y = 0.78;
const OPEN_RING_Y = 0.96;
const PACKED_RING_Y = 0.72;

export async function createCanSatScene(
  host: HTMLElement,
  options: CreateOptions,
): Promise<CanSatSceneController | null> {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !options.mobile,
      powerPreference: options.mobile ? "low-power" : "default",
    });
  } catch {
    return null;
  }

  if (!renderer.getContext()) {
    renderer.dispose();
    return null;
  }

  const mobile = options.mobile;
  const panelCount = mobile ? 6 : 8;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.6);

  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.42;
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Entorn d'estudi procedural: dona reflexos i lluentor de render als metalls.
  const environmentMap = createStudioEnvironment(renderer);
  if (environmentMap) {
    scene.environment = environmentMap;
    scene.environmentIntensity = mobile ? 1.0 : 1.12;
  }

  const camera = new THREE.PerspectiveCamera(29, 1, 0.08, 30);
  camera.position.set(0.46, 0.86, 4.9);
  camera.lookAt(0, 0.62, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 0.32));
  scene.add(new THREE.HemisphereLight(0xffffff, 0x555555, 0.45));
  const key = new THREE.DirectionalLight(0xffffff, mobile ? 2 : 2.5);
  key.position.set(2.6, 3.4, 2.4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, mobile ? 0.7 : 0.85);
  fill.position.set(-2.8, 1.4, 1.8);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, mobile ? 1.15 : 1.65);
  rim.position.set(-1.6, 3.2, -3.4);
  scene.add(rim);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const metal = new THREE.MeshStandardMaterial({
    color: 0xe8e8e6,
    metalness: 0.88,
    roughness: 0.19,
    envMapIntensity: 1.5,
  });
  const metalDark = new THREE.MeshStandardMaterial({
    color: 0x828280,
    metalness: 0.7,
    roughness: 0.34,
    envMapIntensity: 1.15,
  });
  const lidMaterial = new THREE.MeshStandardMaterial({
    color: 0xfafaf8,
    metalness: 0.85,
    roughness: 0.15,
    envMapIntensity: 1.8,
  });
  const cordMaterial = new THREE.MeshStandardMaterial({
    color: 0xfbfbf9,
    metalness: 0.2,
    roughness: 0.45,
    envMapIntensity: 1.4,
  });
  materials.push(metal, metalDark, lidMaterial, cordMaterial);

  const assembly = new THREE.Group();
  scene.add(assembly);

  const shadow = new THREE.Mesh(
    track(new THREE.CircleGeometry(0.78, mobile ? 20 : 32), geometries),
    track(
      new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      }),
      materials,
    ),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.64;
  scene.add(shadow);

  const body = new THREE.Mesh(
    track(new THREE.CylinderGeometry(CAN_RADIUS, CAN_RADIUS, CAN_HEIGHT, mobile ? 20 : 40), geometries),
    metal,
  );
  assembly.add(body);

  const lid = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.445, 0.445, 0.07, mobile ? 20 : 36), geometries),
    lidMaterial,
  );
  lid.position.y = 0.6;
  assembly.add(lid);

  const base = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.445, 0.445, 0.05, mobile ? 20 : 36), geometries),
    metalDark,
  );
  base.position.y = -0.58;
  assembly.add(base);

  for (const y of [0.22, -0.28]) {
    const groove = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.421, 0.008, 6, mobile ? 20 : 36), geometries),
      metalDark,
    );
    groove.rotation.x = Math.PI / 2;
    groove.position.y = y;
    assembly.add(groove);
  }

  const antenna = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.011, 0.011, 0.16, 8), geometries),
    metalDark,
  );
  antenna.position.y = 0.74;
  assembly.add(antenna);
  const antennaTip = new THREE.Mesh(
    track(new THREE.SphereGeometry(0.022, 10, 8), geometries),
    lidMaterial,
  );
  antennaTip.position.y = 0.83;
  assembly.add(antennaTip);

  for (let i = 0; i < 4; i += 1) {
    const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const lug = new THREE.Mesh(
      track(new THREE.TorusGeometry(0.026, 0.0055, 6, 12), geometries),
      lidMaterial,
    );
    lug.position.set(Math.sin(angle) * 0.34, 0.7, Math.cos(angle) * 0.34);
    lug.lookAt(0, 0.7, 0);
    assembly.add(lug);
  }

  const plate = new THREE.Group();
  plate.position.set(0, 0.04, CAN_RADIUS + 0.02);
  const plateFrame = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.58, 0.2, 0.01), geometries),
    lidMaterial,
  );
  plateFrame.position.z = -0.006;
  plate.add(plateFrame);
  const plateBack = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.54, 0.16, 0.012), geometries),
    track(new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.2, roughness: 0.7 }), materials),
  );
  plate.add(plateBack);

  const logoTexture = await loadBrandTexture();
  textures.push(logoTexture);
  const plateFace = new THREE.Mesh(
    track(new THREE.PlaneGeometry(0.5, 0.125), geometries),
    track(
      new THREE.MeshBasicMaterial({
        map: logoTexture,
        toneMapped: false,
      }),
      materials,
    ),
  );
  plateFace.position.z = 0.008;
  plate.add(plateFace);
  assembly.add(plate);

  const canopy = new THREE.Group();
  assembly.add(canopy);
  const panelColors = [0xffffff, 0xe9e9e7, 0xc7c7c5, 0xf4f4f2];
  const sector = (Math.PI * 2) / panelCount;
  for (let i = 0; i < panelCount; i += 1) {
    const gap = 0.05;
    const panel = new THREE.Mesh(
      track(
        new THREE.SphereGeometry(
          CANOPY_RADIUS,
          mobile ? 4 : 6,
          mobile ? 6 : 9,
          i * sector + gap / 2,
          Math.max(0.08, sector - gap),
          0.06,
          Math.PI * 0.46,
        ),
        geometries,
      ),
      track(
        new THREE.MeshStandardMaterial({
          color: panelColors[i % panelColors.length],
          roughness: 0.72,
          metalness: 0.04,
          envMapIntensity: 1.15,
          side: THREE.DoubleSide,
        }),
        materials,
      ),
    );
    canopy.add(panel);
  }
  const apex = new THREE.Mesh(
    track(new THREE.SphereGeometry(0.045, 10, 8), geometries),
    lidMaterial,
  );
  apex.position.y = CANOPY_RADIUS * 0.92;
  canopy.add(apex);

  const ring = new THREE.Mesh(
    track(new THREE.TorusGeometry(0.15, 0.007, 8, mobile ? 16 : 28), geometries),
    lidMaterial,
  );
  ring.rotation.x = Math.PI / 2;
  assembly.add(ring);

  const cordGeometry = track(new THREE.CylinderGeometry(0.0032, 0.0032, 1, 5), geometries);
  const cords: Array<{ mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3 }> = [];

  function addCord() {
    const mesh = new THREE.Mesh(cordGeometry, cordMaterial);
    assembly.add(mesh);
    cords.push({ mesh, from: new THREE.Vector3(), to: new THREE.Vector3() });
    return cords[cords.length - 1];
  }

  for (let i = 0; i < panelCount; i += 1) addCord();
  for (let i = 0; i < 4; i += 1) addCord();

  let yaw = 0.12;
  let pitch = -0.06;
  let dragging = false;
  let tracking = false;
  let pointerId = -1;
  let lastX = 0;
  let lastY = 0;
  let reducedMotion = options.reducedMotion;
  let deploy = reducedMotion ? 1 : 0;
  let deployTarget = 1;
  let autoPausedUntil = reducedMotion ? Number.POSITIVE_INFINITY : 0;
  const intervalMs = 10 * 1000;
  let nextInterval = performance.now() + intervalMs;
  let visible = true;
  let running = true;
  let raf = 0;
  let lastTime = performance.now();

  function pauseAuto(ms = 4500) {
    autoPausedUntil = performance.now() + ms;
  }

  function ease(t: number) {
    return 1 - (1 - t) ** 3;
  }

  function layoutDeploy() {
    const t = reducedMotion ? 1 : ease(deploy);
    canopy.position.y = PACKED_RIM_Y + (OPEN_RIM_Y - PACKED_RIM_Y) * t;
    const scale = 0.14 + 0.86 * t;
    canopy.scale.setScalar(scale);
    ring.position.y = PACKED_RING_Y + (OPEN_RING_Y - PACKED_RING_Y) * t;

    for (let i = 0; i < panelCount; i += 1) {
      const angle = (i / panelCount) * Math.PI * 2;
      const radius = CANOPY_RADIUS * scale;
      const cord = cords[i];
      cord.from.set(Math.sin(angle) * radius, canopy.position.y, Math.cos(angle) * radius);
      cord.to.set(Math.sin(angle) * 0.15, ring.position.y, Math.cos(angle) * 0.15);
      placeCord(cord);
    }

    for (let i = 0; i < 4; i += 1) {
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const cord = cords[panelCount + i];
      cord.from.set(Math.sin(angle) * 0.15, ring.position.y, Math.cos(angle) * 0.15);
      cord.to.set(Math.sin(angle) * 0.34, 0.7, Math.cos(angle) * 0.34);
      placeCord(cord);
    }
  }

  const yAxis = new THREE.Vector3(0, 1, 0);
  const direction = new THREE.Vector3();

  function placeCord(cord: { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3 }) {
    direction.subVectors(cord.to, cord.from);
    const length = Math.max(direction.length(), 0.001);
    cord.mesh.position.copy(cord.from).add(cord.to).multiplyScalar(0.5);
    cord.mesh.quaternion.setFromUnitVectors(yAxis, direction.multiplyScalar(1 / length));
    cord.mesh.scale.set(1, length, 1);
  }

  function resize() {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (width < 2 || height < 2) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function render(now: number) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (!reducedMotion && deploy < deployTarget) {
      deploy = Math.min(deployTarget, deploy + dt / 1.45);
    }
    if (reducedMotion) deploy = 1;
    if (!reducedMotion && now >= nextInterval) {
      deploy = 0;
      deployTarget = 1;
      nextInterval = now + intervalMs;
    }
    layoutDeploy();
    const auto = !reducedMotion && !dragging && deploy >= 1;
    if (auto) yaw += 0.018 * dt;
    if (now >= nextInterval) {
      deploy = 0;
      deployTarget = 1;
      nextInterval = now + intervalMs;
    }
    assembly.rotation.y = yaw;
    assembly.rotation.x = pitch;
    renderer.render(scene, camera);
  }

  function frame(now: number) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) return;
    render(now);
  }

  function start() {
    if (!running || raf) return;
    lastTime = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  function onPointerDown(event: PointerEvent) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    tracking = true;
    pointerId = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    if (event.pointerType === "mouse") {
      dragging = true;
      host.setPointerCapture(event.pointerId);
      pauseAuto();
    }
  }

  function onPointerMove(event: PointerEvent) {
    if (!tracking || event.pointerId !== pointerId) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (!dragging && event.pointerType !== "mouse") {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        tracking = false;
        return;
      }
      if (Math.abs(dx) < 8) return;
      dragging = true;
      host.setPointerCapture(event.pointerId);
    }
    if (!dragging) return;
    lastX = event.clientX;
    lastY = event.clientY;
    yaw += dx * 0.0052;
    pitch = THREE.MathUtils.clamp(pitch - dy * 0.0036, -0.36, 0.38);
    pauseAuto();
  }

  function endPointer(event: PointerEvent) {
    if (event.pointerId !== pointerId) return;
    dragging = false;
    tracking = false;
    pointerId = -1;
    if (host.hasPointerCapture(event.pointerId)) host.releasePointerCapture(event.pointerId);
    pauseAuto();
    nextInterval = performance.now() + intervalMs;
  }

  function onKeyDown(event: KeyboardEvent) {
    if (host !== document.activeElement) return;
    const step = event.shiftKey ? 0.09 : 0.045;
    if (event.key === "ArrowLeft") yaw -= step;
    else if (event.key === "ArrowRight") yaw += step;
    else if (event.key === "ArrowUp") pitch = THREE.MathUtils.clamp(pitch + step * 0.65, -0.36, 0.38);
    else if (event.key === "ArrowDown") pitch = THREE.MathUtils.clamp(pitch - step * 0.65, -0.36, 0.38);
    else return;
    pauseAuto();
    event.preventDefault();
  }

  function onVisibility() {
    if (document.hidden) stop();
    else if (visible) start();
  }

  const resizeObserver = new ResizeObserver(() => resize());
  resizeObserver.observe(host);
  host.addEventListener("pointerdown", onPointerDown);
  host.addEventListener("pointermove", onPointerMove);
  host.addEventListener("pointerup", endPointer);
  host.addEventListener("pointercancel", endPointer);
  host.addEventListener("keydown", onKeyDown);
  document.addEventListener("visibilitychange", onVisibility);

  layoutDeploy();
  resize();
  start();

  return {
    setReducedMotion(value: boolean) {
      reducedMotion = value;
      if (value) {
        deploy = 1;
        deployTarget = 1;
        autoPausedUntil = Number.POSITIVE_INFINITY;
        nextInterval = performance.now() + intervalMs;
        layoutDeploy();
      } else if (autoPausedUntil === Number.POSITIVE_INFINITY) {
        autoPausedUntil = 0;
        nextInterval = performance.now() + intervalMs;
      }
    },
    setVisible(value: boolean) {
      visible = value;
      if (value && !document.hidden) start();
      else stop();
    },
    dispose() {
      running = false;
      stop();
      resizeObserver.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", endPointer);
      host.removeEventListener("pointercancel", endPointer);
      host.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.remove();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      textures.forEach((texture) => texture.dispose());
      environmentMap?.dispose();
      renderer.dispose();
    },
  };
}

function track<T>(item: T, list: T[]) {
  list.push(item);
  return item;
}

/**
 * Genera un entorn d'estudi equirectangular (cel blanc, softboxes i terra fosc)
 * i el converteix a PMREM. Sense fitxers externs: tot es dibuixa en un canvas.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const sky = context.createLinearGradient(0, 0, 0, 256);
  sky.addColorStop(0, "#ffffff");
  sky.addColorStop(0.7, "#f4f4f2");
  sky.addColorStop(1, "#c8c8c6");
  context.fillStyle = sky;
  context.fillRect(0, 0, canvas.width, 256);

  const floor = context.createLinearGradient(0, 256, 0, canvas.height);
  floor.addColorStop(0, "#8a8a88");
  floor.addColorStop(0.25, "#2e2e2e");
  floor.addColorStop(1, "#050505");
  context.fillStyle = floor;
  context.fillRect(0, 256, canvas.width, 256);

  context.save();
  context.filter = "blur(18px)";

  // Softboxes verticals: els reflexos principals del metall.
  context.fillStyle = "rgba(255, 255, 255, 0.98)";
  for (const [x, width, height] of [
    [110, 110, 300],
    [365, 70, 260],
    [655, 130, 280],
    [920, 80, 240],
  ]) {
    context.fillRect(x - width / 2, 246 - height / 2, width, height);
  }

  // Franges fosques: donen contorn i profunditat al cilindre.
  context.fillStyle = "rgba(8, 8, 8, 0.9)";
  for (const [x, width] of [
    [240, 72],
    [520, 96],
    [790, 66],
  ]) {
    context.fillRect(x - width / 2, 70, width, 360);
  }

  context.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromEquirectangular(texture).texture;
  texture.dispose();
  pmrem.dispose();
  return environment;
}

async function loadBrandTexture(): Promise<THREE.Texture> {
  try {
    const image = await loadImage("/brand/canceloni-grax-logo-white.png");
    const canvas = fitLogo(image);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
  } catch {
    return textFallbackTexture();
  }
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("logo"));
    image.src = src;
  });
}

function fitLogo(image: HTMLImageElement) {
  const probe = document.createElement("canvas");
  probe.width = image.width;
  probe.height = image.height;
  const probeContext = probe.getContext("2d");
  const output = document.createElement("canvas");
  output.width = 1024;
  output.height = 256;
  const context = output.getContext("2d");
  if (!probeContext || !context) return textFallbackCanvas();

  probeContext.drawImage(image, 0, 0);
  const pixels = probeContext.getImageData(0, 0, image.width, image.height).data;
  let minX = image.width;
  let minY = image.height;
  let maxX = 0;
  let maxY = 0;
  const step = Math.max(1, Math.floor(Math.min(image.width, image.height) / 280));
  for (let y = 0; y < image.height; y += step) {
    for (let x = 0; x < image.width; x += step) {
      const index = (y * image.width + x) * 4;
      if (pixels[index] + pixels[index + 1] + pixels[index + 2] > 48) {
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX <= minX || maxY <= minY) return textFallbackCanvas();

  const pad = step * 2;
  const sx = Math.max(0, minX - pad);
  const sy = Math.max(0, minY - pad);
  const sw = Math.min(image.width - sx, maxX - minX + pad * 2);
  const sh = Math.min(image.height - sy, maxY - minY + pad * 2);
  context.fillStyle = "#111111";
  context.fillRect(0, 0, output.width, output.height);
  const margin = 28;
  const scale = Math.min((output.width - margin * 2) / sw, (output.height - margin * 2) / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  context.drawImage(image, sx, sy, sw, sh, (output.width - dw) / 2, (output.height - dh) / 2, dw, dh);
  return output;
}

function textFallbackTexture() {
  const texture = new THREE.CanvasTexture(textFallbackCanvas());
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function textFallbackCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  context.fillStyle = "#111111";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#f5f5f3";
  context.font = "600 72px 'Space Grotesk', sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("canceloni.grax", canvas.width / 2, canvas.height / 2);
  return canvas;
}
