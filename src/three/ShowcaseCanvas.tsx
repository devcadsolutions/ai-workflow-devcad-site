import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { ShowcaseItem } from '../content/showcaseItems';
import {
  computeCarouselWaveStrength,
  resolveDirectionalSnap,
  shortestCarouselDelta,
  wrapCarouselIndex,
} from '../utils/workflowLogic';
import { createShowcaseCardTexture } from './cardTextures';
import {
  createGridFloorMaterial,
  createRefractiveLensMaterial,
  createShowcaseCardMaterial,
} from './showcaseShaders';

export type StudioOverlayMode = 'carousel' | 'profile' | 'full' | 'detail' | 'inquiry' | 'cases' | 'privacy';

interface ShowcaseCanvasProps {
  items: ShowcaseItem[];
  activeIndex: number;
  overlayMode: StudioOverlayMode;
  onActiveIndexChange: (index: number) => void;
  onSelectWorkflow: (item: ShowcaseItem) => void;
}

const _rayPointer = new THREE.Vector2();
const _raycaster = new THREE.Raycaster();

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ShowcaseCanvas({
  items,
  activeIndex,
  overlayMode,
  onActiveIndexChange,
  onSelectWorkflow,
}: ShowcaseCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const renderOnceRef = useRef<(() => void) | null>(null);

  const itemsRef = useRef(items);
  itemsRef.current = items;

  const overlayModeRef = useRef(overlayMode);
  overlayModeRef.current = overlayMode;

  const activeIndexRef = useRef(activeIndex);
  const callbacksRef = useRef({ onActiveIndexChange, onSelectWorkflow });
  callbacksRef.current = { onActiveIndexChange, onSelectWorkflow };

  // Target continuous carousel offset controlled both by user scroll/drag and external index requests
  const scrollStateRef = useRef({
    current: activeIndex,
    target: activeIndex,
    gestureAnchor: activeIndex,
    lastWheelAt: 0,
    velocity: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartTarget: 0,
    dragMoved: 0,
    hoverPointerX: 0,
    hoverPointerY: 0,
    hoveredCardIdx: -1,
    lastSyncedActiveIdx: activeIndex,
    impulseWave: 0,
  });

  // Clear active drag state when leaving carousel mode so returning to canvas never stalls
  useEffect(() => {
    if (overlayMode !== 'carousel') {
      const state = scrollStateRef.current;
      state.isDragging = false;
      state.dragMoved = 0;
      state.hoveredCardIdx = -1;
    }
    renderOnceRef.current?.();
  }, [overlayMode]);

  // Sync external activeIndex changes (e.g. HUD arrows or neighbor click)
  useEffect(() => {
    const state = scrollStateRef.current;
    const count = itemsRef.current.length;
    if (count === 0) return;
    if (activeIndex !== state.lastSyncedActiveIdx) {
      const delta = shortestCarouselDelta(state.target, activeIndex, count);
      state.target += delta;
      state.gestureAnchor = state.target;
      state.lastSyncedActiveIdx = activeIndex;
      activeIndexRef.current = activeIndex;
      // Add subtle kinetic wave impulse when jumping via arrows/buttons
      state.impulseWave = Math.sign(delta || 1) * 0.65;
    }
    renderOnceRef.current?.();
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const mountEl = container;

    const isSoftwareGl = detectSoftwareWebGL();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(mountEl.clientWidth || window.innerWidth, mountEl.clientHeight || window.innerHeight);
    renderer.setClearColor(0x000000, 1);

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.setAttribute('data-testid', 'studio-webgl-canvas');
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.FogExp2(0x000000, 0.042);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    try {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      pmremGenerator.dispose();
    } catch {
      scene.environment = null;
    }

    const width = mountEl.clientWidth || window.innerWidth;
    const height = mountEl.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);
    const fovDeg = 42;
    const halfTanFov = Math.tan(THREE.MathUtils.degToRad(fovDeg * 0.5));
    const computeCamZ = (nextAspect: number) =>
      Math.max(7.6, 2.85 / (halfTanFov * Math.max(0.38, nextAspect)));

    const camera = new THREE.PerspectiveCamera(fovDeg, aspect, 0.1, 120);
    let baseCamZ = computeCamZ(aspect);
    camera.position.set(0, 0.25, baseCamZ);
    camera.lookAt(0, -0.05, 0);

    // 1. Perspective receding floor grid
    const gridGeo = new THREE.PlaneGeometry(92, 62, 68, 44);
    gridGeo.rotateX(-Math.PI / 2);
    const gridMat = createGridFloorMaterial();
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.set(0, -2.18, -6);
    scene.add(gridMesh);

    // 2. Curved 3D showcase cards
    const cardGeo = new THREE.PlaneGeometry(4.65, 2.8, 44, 28);
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const cardEntries: Array<{
      mesh: THREE.Mesh;
      mat: THREE.ShaderMaterial;
      tex: THREE.CanvasTexture;
      item: ShowcaseItem;
      index: number;
      hoverValue: number;
    }> = [];

    const currentItems = itemsRef.current;
    currentItems.forEach((item, index) => {
      const tex = createShowcaseCardTexture(item, index, maxAnisotropy, () => renderOnceRef.current?.());
      const mat = createShowcaseCardMaterial(tex);
      const mesh = new THREE.Mesh(cardGeo, mat);
      mesh.userData = { cardIndex: index };
      mesh.layers.enable(1);
      scene.add(mesh);
      cardEntries.push({
        mesh,
        mat,
        tex,
        item,
        index,
        hoverValue: 0,
      });
    });

    // 3. Refractive / Chromatic 3D Torus Lens + pitch-black inner portal void for Profile & Full views
    const lensGeo = new THREE.TorusGeometry(2.15, 0.34, 48, 128);
    const lensMat = createRefractiveLensMaterial();
    const lensMesh = new THREE.Mesh(lensGeo, lensMat);
    lensMesh.position.set(0, 0.05, 1.9);
    lensMesh.visible = false;
    scene.add(lensMesh);

    const voidGeo = new THREE.CircleGeometry(2.05, 64);
    const voidMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const voidMesh = new THREE.Mesh(voidGeo, voidMat);
    voidMesh.position.set(0, 0.05, 1.85);
    voidMesh.visible = false;
    scene.add(voidMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Input handlers on canvas / window
    const onWheel = (e: WheelEvent) => {
      if (overlayModeRef.current !== 'carousel') return;
      e.preventDefault();
      const s = scrollStateRef.current;
      const now = performance.now();
      if (now - s.lastWheelAt > 360) {
        s.gestureAnchor = Math.round(s.target);
      }
      s.lastWheelAt = now;
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const step = THREE.MathUtils.clamp(raw * 0.0042, -1.35, 1.35);
      s.target += step;
      if (prefersReducedMotion) {
        const snapped = resolveDirectionalSnap(s.gestureAnchor, s.target, 0.14);
        s.target = snapped;
        s.gestureAnchor = snapped;
      }
      renderOnceRef.current?.();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (overlayModeRef.current !== 'carousel') return;
      const s = scrollStateRef.current;
      s.gestureAnchor = Math.round(s.target);
      s.isDragging = true;
      s.dragStartX = e.clientX;
      s.dragStartTarget = s.target;
      s.dragMoved = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      const s = scrollStateRef.current;
      s.hoverPointerX = nx;
      s.hoverPointerY = ny;

      if (s.isDragging && overlayModeRef.current === 'carousel') {
        const dx = e.clientX - s.dragStartX;
        s.dragMoved = Math.max(s.dragMoved, Math.abs(dx));
        s.target = s.dragStartTarget - dx * 0.0052;
        renderOnceRef.current?.();
      }

      if (overlayModeRef.current === 'carousel') {
        _rayPointer.set(nx, ny);
        _raycaster.layers.set(1);
        _raycaster.setFromCamera(_rayPointer, camera);
        const hits = _raycaster.intersectObjects(
          cardEntries.map((c) => c.mesh),
          false,
        );
        if (hits.length > 0) {
          s.hoveredCardIdx = Number(hits[0].object.userData.cardIndex ?? -1);
          renderer.domElement.style.cursor = 'pointer';
        } else {
          s.hoveredCardIdx = -1;
          renderer.domElement.style.cursor = s.isDragging ? 'grabbing' : 'grab';
        }
      } else {
        s.hoveredCardIdx = -1;
        renderer.domElement.style.cursor = 'default';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const s = scrollStateRef.current;
      if (!s.isDragging) return;
      const wasClick = s.dragMoved < 8;
      s.isDragging = false;

      if (wasClick && overlayModeRef.current === 'carousel') {
        const rect = renderer.domElement.getBoundingClientRect();
        _rayPointer.set(
          ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
          -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1,
        );
        _raycaster.layers.set(1);
        _raycaster.setFromCamera(_rayPointer, camera);
        const hits = _raycaster.intersectObjects(
          cardEntries.map((c) => c.mesh),
          false,
        );
        if (hits.length > 0) {
          const clickedIndex = Number(hits[0].object.userData.cardIndex ?? -1);
          const count = cardEntries.length;
          if (clickedIndex >= 0 && count > 0) {
            const focusedIndex = wrapCarouselIndex(Math.round(s.current), count);
            if (clickedIndex === focusedIndex) {
              callbacksRef.current.onSelectWorkflow(cardEntries[clickedIndex].item);
            } else {
              const delta = shortestCarouselDelta(s.target, clickedIndex, count);
              s.target += delta;
              s.gestureAnchor = s.target;
              s.impulseWave = Math.sign(delta || 1) * 0.65;
            }
          }
        }
      } else {
        // Commit short deliberate drags in the user's intended direction
        const snapped = resolveDirectionalSnap(s.gestureAnchor, s.target, 0.14);
        s.target = snapped;
        s.gestureAnchor = snapped;
      }
      renderOnceRef.current?.();
    };

    const onPointerCancel = () => {
      const s = scrollStateRef.current;
      if (!s.isDragging) return;
      s.isDragging = false;
      const snapped = resolveDirectionalSnap(s.gestureAnchor, s.target, 0.14);
      s.target = snapped;
      s.gestureAnchor = snapped;
      renderOnceRef.current?.();
    };

    const canvasEl = renderer.domElement;
    window.addEventListener('wheel', onWheel, { passive: false });
    canvasEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerCancel);

    const onResize = () => {
      const w = mountEl.clientWidth || window.innerWidth;
      const h = mountEl.clientHeight || window.innerHeight;
      const nextAspect = w / Math.max(1, h);
      baseCamZ = computeCamZ(nextAspect);
      camera.aspect = nextAspect;
      camera.position.z = baseCamZ;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
      renderOnceRef.current?.();
    };
    window.addEventListener('resize', onResize);

    // Animation loop with software-WebGL afterDraw() pacing
    let disposed = false;
    let frameId = 0;
    let staticFramePending = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let overlayDimSmooth = 1;
    let lensOpacitySmooth = 0;
    let lensModeSmooth = 1;
    let lensScaleSmooth = 0.85;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext | null;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      let polls = 0;
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        polls += 1;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED && polls < 30) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;

      const now = performance.now();
      const dt = prefersReducedMotion ? 1 : Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (prefersReducedMotion) elapsed = 0;
      else elapsed += dt;

      const s = scrollStateRef.current;
      const count = cardEntries.length;
      const mode = overlayModeRef.current;

      // Magnetic directional settle toward whole slot once wheel settles
      if (prefersReducedMotion && !s.isDragging) {
        const snapDest = resolveDirectionalSnap(s.gestureAnchor, s.target, 0.14);
        s.target = snapDest;
        s.gestureAnchor = snapDest;
      }
      if (!s.isDragging && Math.abs(s.target - Math.round(s.target)) > 0.001) {
        if (now - s.lastWheelAt > 240) {
          const snapDest = resolveDirectionalSnap(s.gestureAnchor, s.target, 0.14);
          s.target = THREE.MathUtils.damp(s.target, snapDest, 5.5, dt);
          if (Math.abs(s.target - snapDest) < 0.025) {
            s.target = snapDest;
            s.gestureAnchor = snapDest;
          }
        }
      }

      const prevCurrent = s.current;
      s.current = prefersReducedMotion ? s.target : THREE.MathUtils.damp(s.current, s.target, 7.5, dt);
      const instantVelocity = (s.current - prevCurrent) / Math.max(0.004, dt);
      s.impulseWave = prefersReducedMotion ? 0 : THREE.MathUtils.damp(s.impulseWave, 0, 5.5, dt);
      s.velocity = prefersReducedMotion ? 0 : THREE.MathUtils.damp(
        s.velocity,
        instantVelocity * 0.34 + s.impulseWave,
        9.0,
        dt,
      );
      const waveStrength = prefersReducedMotion ? 0 : computeCarouselWaveStrength(s.velocity);

      // Smooth overlay transitions
      const targetDim = mode === 'carousel' ? 1.0 : mode === 'detail' || mode === 'inquiry' || mode === 'cases' ? 0.18 : 0.34;
      overlayDimSmooth = prefersReducedMotion ? targetDim : THREE.MathUtils.damp(overlayDimSmooth, targetDim, 6.5, dt);

      const targetLensOpacity = mode === 'profile' || mode === 'full' ? 1.0 : 0.0;
      const targetLensMode = mode === 'full' ? 2.0 : 1.0;
      const targetLensScale = mode === 'profile' ? 1.0 : mode === 'full' ? 1.24 : 0.78;
      lensOpacitySmooth = prefersReducedMotion ? targetLensOpacity : THREE.MathUtils.damp(lensOpacitySmooth, targetLensOpacity, 6.5, dt);
      lensModeSmooth = prefersReducedMotion ? targetLensMode : THREE.MathUtils.damp(lensModeSmooth, targetLensMode, 5.5, dt);
      lensScaleSmooth = prefersReducedMotion ? targetLensScale : THREE.MathUtils.damp(lensScaleSmooth, targetLensScale, 6.5, dt);

      // Update camera gentle parallax
      const targetCamX = prefersReducedMotion ? 0 : s.hoverPointerX * 0.24 * overlayDimSmooth;
      const targetCamY = prefersReducedMotion ? 0.25 : 0.25 + s.hoverPointerY * 0.12 * overlayDimSmooth;
      camera.position.x = prefersReducedMotion ? targetCamX : THREE.MathUtils.damp(camera.position.x, targetCamX, 4.5, dt);
      camera.position.y = prefersReducedMotion ? targetCamY : THREE.MathUtils.damp(camera.position.y, targetCamY, 4.5, dt);
      camera.lookAt(0, -0.05, 0);

      // Update floor grid uniforms
      gridMat.uniforms.uTime.value = elapsed;
      gridMat.uniforms.uGridOffset.value = s.current;
      gridMat.uniforms.uVelocity.value = waveStrength;
      gridMat.uniforms.uOverlayDim.value = mode === 'detail' ? 0.28 : 1.0;

      // Update cards around cyclic track
      const spacing = 5.75;

      for (let i = 0; i < count; i++) {
        const entry = cardEntries[i];
        let rel = i - wrapCarouselIndex(s.current, count);
        if (rel > count / 2) rel -= count;
        if (rel < -count / 2) rel += count;

        const worldX = rel * spacing;
        const absRel = Math.abs(rel);
        const focusWeight = THREE.MathUtils.clamp(1.0 - absRel * 0.55, 0.2, 1.0);
        const depthZ = -absRel * 0.78 - (mode === 'carousel' ? 0 : 1.6);

        entry.mesh.position.set(worldX, 0.05, depthZ);
        entry.mesh.rotation.y = -rel * 0.16;

        const targetHover = s.hoveredCardIdx === i && mode === 'carousel' ? 1.0 : 0.0;
        entry.hoverValue = prefersReducedMotion ? 0 : THREE.MathUtils.damp(entry.hoverValue, targetHover, 8.0, dt);

        entry.mat.uniforms.uTime.value = elapsed;
        entry.mat.uniforms.uVelocity.value = waveStrength;
        entry.mat.uniforms.uWorldX.value = worldX;
        entry.mat.uniforms.uHover.value = entry.hoverValue;
        entry.mat.uniforms.uFocusWeight.value = focusWeight;
        entry.mat.uniforms.uOverlayDim.value = overlayDimSmooth;
        entry.mat.uniforms.uPointer.value.set(
          prefersReducedMotion ? 0 : s.hoverPointerX,
          prefersReducedMotion ? 0 : s.hoverPointerY,
        );
      }

      // Update refractive torus lens & inner black void portal
      const responsiveLensFactor = camera.aspect < 0.85 ? 0.78 : 1.0;
      lensMesh.visible = lensOpacitySmooth > 0.02;
      voidMesh.visible = lensMesh.visible;
      if (lensMesh.visible) {
        const appliedScale = lensScaleSmooth * responsiveLensFactor;
        lensMesh.scale.setScalar(appliedScale);
        voidMesh.scale.setScalar(appliedScale * 1.04);
        lensMesh.rotation.x = prefersReducedMotion ? 0 : THREE.MathUtils.damp(
          lensMesh.rotation.x,
          s.hoverPointerY * 0.14 + Math.sin(elapsed * 0.45) * 0.06,
          4.0,
          dt,
        );
        lensMesh.rotation.y = prefersReducedMotion ? 0 : THREE.MathUtils.damp(
          lensMesh.rotation.y,
          s.hoverPointerX * 0.18 + Math.cos(elapsed * 0.35) * 0.06,
          4.0,
          dt,
        );
        lensMat.uniforms.uTime.value = elapsed;
        lensMat.uniforms.uOpacity.value = lensOpacitySmooth;
        lensMat.uniforms.uMode.value = lensModeSmooth;
        voidMat.opacity = lensOpacitySmooth * 0.96;
      }

      // Sync React active index only when snapped slot changes (low frequency)
      if (count > 0) {
        const nearest = wrapCarouselIndex(Math.round(s.current), count);
        if (nearest !== s.lastSyncedActiveIdx) {
          s.lastSyncedActiveIdx = nearest;
          activeIndexRef.current = nearest;
          callbacksRef.current.onActiveIndexChange(nearest);
        }
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      } else if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (prefersReducedMotion) {
      renderOnceRef.current = () => {
        if (disposed || staticFramePending) return;
        staticFramePending = true;
        frameId = requestAnimationFrame(() => {
          staticFramePending = false;
          tick();
        });
      };
      tick();
    } else if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      renderOnceRef.current = null;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);

      window.removeEventListener('wheel', onWheel);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerCancel);
      window.removeEventListener('resize', onResize);

      cardGeo.dispose();
      gridGeo.dispose();
      gridMat.dispose();
      lensGeo.dispose();
      lensMat.dispose();
      voidGeo.dispose();
      voidMat.dispose();
      cardEntries.forEach((entry) => {
        entry.mat.dispose();
        entry.tex.dispose();
      });
      envTarget?.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === mountEl) {
        mountEl.removeChild(canvasEl);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 bg-black overflow-hidden select-none touch-none">
      <div ref={mountRef} className="w-full h-full touch-none" />
    </div>
  );
}
