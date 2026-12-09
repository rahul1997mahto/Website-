import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { getRenderProfile } from '../utils/deviceTier';
import { COMPANY } from '../data/siteContent';

interface HeroLogo3DProps {
  scrollProgressRef: React.RefObject<number>;
}

// Module-scope reusable math objects for zero-GC render ticks
const _targetScale = new THREE.Vector3();

/**
 * Generates a subtle brushed-steel / powder-coat micro-grain bump texture procedurally.
 */
function createMicroGrainTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 1600; i++) {
      const x = (i * 73) % 128;
      const y = (i * 41) % 128;
      const shade = 112 + (i % 32);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(x, y, 2, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Builds the exact brand folded "S" bar geometry matching the user's monogram:
 * A thick rounded folded bar rotated ~42° with crisp flat cut ends.
 */
function createFoldedSBarShape(): THREE.Shape {
  const d = 0.68; // centerline distance between parallel legs
  const R = d / 2; // 0.34 bend radius
  const w = 0.23; // half-width of the bar (total thickness = 0.46)
  const outerR = R + w; // 0.57
  const innerR = R - w; // 0.11
  const legOuter = 0.78;
  const legTip = 0.20;

  const shape = new THREE.Shape();
  // Top leg outer edge -> left U-bend
  shape.moveTo(legTip, d + w);
  shape.lineTo(-legOuter, d + w);
  // Left U-bend outer semicircle around (-legOuter, +R)
  shape.absarc(-legOuter, R, outerR, Math.PI / 2, (3 * Math.PI) / 2, false);
  // Middle leg bottom edge -> right U-bend inner semicircle
  shape.lineTo(legOuter, -w);
  shape.absarc(legOuter, -R, innerR, Math.PI / 2, -Math.PI / 2, true);
  // Bottom leg inner edge -> flat cut tip
  shape.lineTo(-legTip, -d + w);
  shape.lineTo(-legTip, -d - w);
  // Bottom leg outer edge -> right U-bend outer semicircle
  shape.lineTo(legOuter, -d - w);
  shape.absarc(legOuter, -R, outerR, -Math.PI / 2, Math.PI / 2, false);
  // Middle leg top edge -> left U-bend inner semicircle
  shape.lineTo(-legOuter, w);
  shape.absarc(-legOuter, R, innerR, -Math.PI / 2, Math.PI / 2, true);
  // Top leg inner edge -> back to top flat tip
  shape.lineTo(legTip, d - w);
  shape.closePath();

  return shape;
}

/**
 * Real-time Three.js 3D scene for the InSite Build folded S-bar + glowing red dot,
 * architectural construction grid lines, and subtle ambient structural particles.
 */
export default function HeroLogo3D({ scrollProgressRef }: HeroLogo3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const profile = getRenderProfile();
    if (profile.prefersReducedMotion) {
      setFallbackMode(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: profile.antialias,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setSize(width, height);
    renderer.setPixelRatio(profile.maxPixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.set(0, 0.15, width < 768 ? 6.6 : 5.3);

    // Studio reflection environment (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Three-point warm/cool industrial studio lighting
    const hemi = new THREE.HemisphereLight(0xffffff, 0x262626, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4.5, 6.0, 6.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.35);
    rimLight.position.set(-5.0, -2.5, -4.0);
    scene.add(rimLight);

    const redAccentLight = new THREE.PointLight(0xe10600, 2.4, 8, 2);
    redAccentLight.position.set(0.0, 1.35, 0.85);
    scene.add(redAccentLight);

    // Composite 3-part hero logo group (white folded S-bar + steel backing spine + glowing #E10600 red dot)
    const logoGroup = new THREE.Group();
    const isDesktop = width >= 768;
    const basePosX = isDesktop ? 1.35 : 0;
    const basePosY = isDesktop ? 0.12 : 1.05;
    const baseScale = isDesktop ? 1.08 : 0.86;
    logoGroup.position.set(basePosX, basePosY, 0);
    logoGroup.scale.setScalar(baseScale);
    scene.add(logoGroup);

    const microGrain = createMicroGrainTexture();
    microGrain.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Part 1: Primary crisp white folded S-bar with beveled architectural edges
    const barShape = createFoldedSBarShape();
    const barGeo = new THREE.ExtrudeGeometry(barShape, {
      depth: 0.36,
      bevelEnabled: true,
      bevelThickness: 0.055,
      bevelSize: 0.048,
      bevelSegments: 5,
      curveSegments: 32,
    });
    barGeo.center();

    const barMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0x383838,
      emissiveIntensity: 0.45,
      roughness: 0.22,
      metalness: 0.1,
      clearcoat: 0.65,
      clearcoatRoughness: 0.15,
      bumpMap: microGrain,
      bumpScale: 0.006,
    });

    const barMesh = new THREE.Mesh(barGeo, barMat);
    barMesh.rotation.z = THREE.MathUtils.degToRad(42);
    barMesh.position.set(0, -0.22, 0);
    logoGroup.add(barMesh);

    // Part 2: Recessed dark-steel structural backing spine (contrasting roughness/metalness)
    const spineGeo = new THREE.ExtrudeGeometry(barShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.068,
      bevelSegments: 3,
      curveSegments: 24,
    });
    spineGeo.center();

    const spineMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.5,
      metalness: 0.88,
    });

    const spineMesh = new THREE.Mesh(spineGeo, spineMat);
    spineMesh.rotation.z = THREE.MathUtils.degToRad(42);
    spineMesh.position.set(0, -0.22, -0.14);
    logoGroup.add(spineMesh);

    // Part 3: Glowing #E10600 red sphere forming the "i"
    const dotGeo = new THREE.SphereGeometry(0.28, 32, 32);
    const dotMat = new THREE.MeshPhysicalMaterial({
      color: 0xe10600,
      emissive: 0xe10600,
      emissiveIntensity: 1.05,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
    });
    const dotMesh = new THREE.Mesh(dotGeo, dotMat);
    dotMesh.position.set(0.0, 0.96, 0.06);
    logoGroup.add(dotMesh);

    // Architectural construction grid lines (blueprint floor & rear elevation datum)
    const gridGroup = new THREE.Group();
    const floorGrid = new THREE.GridHelper(24, 24, 0xe10600, 0x242424);
    floorGrid.position.set(0, -2.55, -2.2);
    if (Array.isArray(floorGrid.material)) {
      floorGrid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.28;
      });
    } else {
      floorGrid.material.transparent = true;
      floorGrid.material.opacity = 0.28;
    }
    gridGroup.add(floorGrid);

    const backdropGrid = new THREE.GridHelper(22, 22, 0x333333, 0x181818);
    backdropGrid.rotation.x = Math.PI / 2;
    backdropGrid.position.set(0, 0, -4.8);
    if (Array.isArray(backdropGrid.material)) {
      backdropGrid.material.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.22;
      });
    } else {
      backdropGrid.material.transparent = true;
      backdropGrid.material.opacity = 0.22;
    }
    gridGroup.add(backdropGrid);
    scene.add(gridGroup);

    // Subtle construction survey particles (adaptive count for low-end mobile)
    const pCount = profile.particleCount;
    const pPositions = new Float32Array(pCount * 3);
    const pColors = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      // Deterministic pseudo-random layout for clean repeatability
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const rx = seed1 - Math.floor(seed1);
      const ry = seed2 - Math.floor(seed2);
      const rz = seed3 - Math.floor(seed3);

      pPositions[i * 3] = (rx - 0.5) * 14;
      pPositions[i * 3 + 1] = (ry - 0.5) * 9;
      pPositions[i * 3 + 2] = (rz - 0.5) * 7 - 1.5;

      const isRedSpark = i % 9 === 0;
      pColors[i * 3] = isRedSpark ? 0.88 : 0.85;
      pColors[i * 3 + 1] = isRedSpark ? 0.02 : 0.85;
      pColors[i * 3 + 2] = isRedSpark ? 0.0 : 0.85;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.045,
      sizeAttenuation: true,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    if (!profile.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interactive pointer, touch drag & mobile gyroscope targets
    let targetInputX = 0;
    let targetInputY = 0;
    let currentInputX = 0;
    let currentInputY = 0;
    let dragRotY = 0;
    let isDragging = false;
    let lastTouchX = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetInputX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetInputY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        lastTouchX = e.touches[0].clientX;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - lastTouchX;
      lastTouchX = e.touches[0].clientX;
      dragRotY += dx * 0.008;
    };

    const onTouchEnd = () => {
      isDragging = false;
    };

    const onDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      targetInputX = THREE.MathUtils.clamp(e.gamma / 35, -1, 1);
      targetInputY = THREE.MathUtils.clamp((e.beta - 35) / 35, -1, 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('deviceorientation', onDeviceOrientation, { passive: true });

    let currentWidth = width;
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      currentWidth = w;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 6.2 : 5.3;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackMode(true);
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    let frameId = 0;
    let disposed = false;
    const startMs = performance.now();
    let lastMs = startMs;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastMs) / 1000, 0.1);
      lastMs = now;
      const elapsed = (now - startMs) / 1000;

      currentInputX = THREE.MathUtils.damp(currentInputX, targetInputX, 4.5, dt);
      currentInputY = THREE.MathUtils.damp(currentInputY, targetInputY, 4.5, dt);
      dragRotY = THREE.MathUtils.damp(dragRotY, 0, 2.2, dt);

      const scrollP = THREE.MathUtils.clamp(scrollProgressRef.current ?? 0, 0, 1);
      const desktopLayout = currentWidth >= 768;
      const anchorX = desktopLayout ? 1.35 : 0;
      const anchorY = desktopLayout ? 0.12 : 1.05;
      const anchorScale = desktopLayout ? 1.08 : 0.86;

      // Scroll-driven scaling & lateral translation into the next section
      const targetX = THREE.MathUtils.lerp(anchorX, desktopLayout ? -2.2 : 0, scrollP);
      const targetY = THREE.MathUtils.lerp(anchorY, 0.35, scrollP) + Math.sin(elapsed * 1.15) * 0.08;
      const targetS = THREE.MathUtils.lerp(anchorScale, anchorScale * 0.62, scrollP);

      logoGroup.position.x = THREE.MathUtils.damp(logoGroup.position.x, targetX, 6, dt);
      logoGroup.position.y = THREE.MathUtils.damp(logoGroup.position.y, targetY, 6, dt);
      _targetScale.setScalar(targetS);
      logoGroup.scale.lerp(_targetScale, 1 - Math.exp(-6 * dt));

      // Continuous rotation + pointer/gyro tilt + scroll twist
      logoGroup.rotation.y =
        Math.sin(elapsed * 0.45) * 0.28 +
        currentInputX * 0.42 +
        dragRotY +
        scrollP * Math.PI * 0.65;
      logoGroup.rotation.x =
        Math.cos(elapsed * 0.55) * 0.08 -
        currentInputY * 0.28 +
        scrollP * 0.25;

      // Subtle independent hover on the glowing red "i" node
      dotMesh.position.y = 0.96 + Math.sin(elapsed * 1.8) * 0.04;
      redAccentLight.position.y = dotMesh.position.y + 0.25;
      redAccentLight.intensity = 2.2 + Math.sin(elapsed * 2.2) * 0.4;

      particles.rotation.y = elapsed * 0.025 + currentInputX * 0.05;
      gridGroup.rotation.y = currentInputX * 0.04;

      renderer.render(scene, camera);

      if (profile.isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('deviceorientation', onDeviceOrientation);
      window.removeEventListener('resize', onResize);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);

      barGeo.dispose();
      barMat.dispose();
      spineGeo.dispose();
      spineMat.dispose();
      dotGeo.dispose();
      dotMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      microGrain.dispose();
      envTex.dispose();
      renderer.dispose();

      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [scrollProgressRef]);

  if (fallbackMode) {
    return (
      <div className="absolute inset-0 flex items-center justify-center md:justify-end md:pr-20 pointer-events-none">
        <div className="relative w-56 h-56 sm:w-72 sm:h-72 opacity-90">
          <img
            src={COMPANY.logoSrc}
            alt="InSite Build architectural logo"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="hero-3d-canvas"
      className="absolute inset-0 z-0 touch-pan-y"
    />
  );
}
