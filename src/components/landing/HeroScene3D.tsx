import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createMainDashboardTexture,
  createSatelliteCardTexture,
  type SatelliteCardSpec,
} from './proceduralTextures';

export interface HeroScene3DProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

// Pre-allocated math helpers outside render loop (zero GC churn)
const _pointerTarget = { x: 0, y: 0 };

function createRoundedPanelShape(width: number, height: number, radius: number): THREE.Shape {
  const x = -width / 2;
  const y = -height / 2;
  const shape = new THREE.Shape();
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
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

export default function HeroScene3D({ scrollProgressRef }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x06080f, 1);
    renderer.shadowMap.enabled = false;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06080f);
    scene.fog = new THREE.FogExp2(0x06080f, 0.048);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0, 0.45, 8.6);

    // Studio Environment Reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    // 3-Point Studio Lighting Rig
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0b1021, 0.85);
    scene.add(hemiLight);

    const violetRim = new THREE.DirectionalLight(0x8b5cf6, 1.9);
    violetRim.position.set(-6, 3.5, -4);
    scene.add(violetRim);

    const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
    const disposables: Array<{ dispose: () => void }> = [envTexture];

    // Main Assembly Group (shifted right/below headline on wide screens for balanced composition)
    const rootGroup = new THREE.Group();
    rootGroup.position.set(0, -0.35, 0);
    scene.add(rootGroup);

    // 1. Primary 3D Console Chassis (3+ part composite procedural model)
    const consoleGroup = new THREE.Group();
    rootGroup.add(consoleGroup);

    const chassisShape = createRoundedPanelShape(5.4, 3.45, 0.22);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    chassisGeo.center();
    const chassisMat = new THREE.MeshStandardMaterial({
      color: 0x161d2f,
      metalness: 0.82,
      roughness: 0.38,
    });
    const chassisMesh = new THREE.Mesh(chassisGeo, chassisMat);
    consoleGroup.add(chassisMesh);
    disposables.push(chassisGeo, chassisMat);

    // Brushed metallic outer rim trim (roughness delta >= 0.25 vs chassis)
    const bezelShape = createRoundedPanelShape(5.52, 3.57, 0.24);
    const bezelHole = createRoundedPanelShape(5.26, 3.31, 0.18);
    bezelShape.holes.push(bezelHole);
    const bezelGeo = new THREE.ExtrudeGeometry(bezelShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    bezelGeo.center();
    const bezelMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.94,
      roughness: 0.12,
    });
    const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
    bezelMesh.position.z = 0.085;
    consoleGroup.add(bezelMesh);
    disposables.push(bezelGeo, bezelMat);

    // Display Glass Screen with Procedural Dashboard Texture
    const screenTex = createMainDashboardTexture(maxAniso);
    const screenGeo = new THREE.PlaneGeometry(5.12, 3.2);
    const screenMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      roughness: 0.2,
      metalness: 0.08,
      emissive: new THREE.Color(0xffffff),
      emissiveMap: screenTex,
      emissiveIntensity: 0.52,
    });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.z = 0.105;
    consoleGroup.add(screenMesh);
    disposables.push(screenTex, screenGeo, screenMat);

    // Subtle metallic rear support strut / rail ring
    const ringGeo = new THREE.TorusGeometry(3.45, 0.016, 12, 96);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      metalness: 0.88,
      roughness: 0.2,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.42;
    ringMesh.rotation.y = -0.18;
    ringMesh.position.z = -0.6;
    rootGroup.add(ringMesh);
    disposables.push(ringGeo, ringMat);

    // 2. Surrounding Orbital Satellite UI Panels
    const satelliteSpecs: Array<{
      spec: SatelliteCardSpec;
      basePos: [number, number, number];
      baseRot: [number, number, number];
      phase: number;
    }> = [
      {
        spec: {
          kicker: 'COMPOSER · READY',
          title: 'Multi-Channel Post',
          metric: '4 Channels',
          accentColor: '#A78BFA',
          lines: ['LinkedIn · Instagram · X', 'Auto-formatted copy'],
        },
        basePos: [-3.45, 1.35, 0.72],
        baseRot: [0.06, 0.28, -0.04],
        phase: 0.0,
      },
      {
        spec: {
          kicker: 'ANALYTICS · SAMPLE',
          title: '30-Day Reach',
          metric: '148.2K',
          accentColor: '#34D399',
          lines: ['+18.4% vs prior window', '4.62% avg engagement'],
        },
        basePos: [3.48, 1.25, 0.65],
        baseRot: [0.05, -0.28, 0.03],
        phase: 1.4,
      },
      {
        spec: {
          kicker: 'CALENDAR · QUEUE',
          title: 'Upcoming Slots',
          metric: 'Tue 09:30',
          accentColor: '#38BDF8',
          lines: ['14 scheduled entries', 'Zero time-slot conflicts'],
        },
        basePos: [-3.3, -1.2, 0.95],
        baseRot: [-0.05, 0.24, 0.03],
        phase: 2.7,
      },
      {
        spec: {
          kicker: 'ACCOUNTS · STATUS',
          title: 'Channel Matrix',
          metric: '3 Sample',
          accentColor: '#C084FC',
          lines: ['IG · LI · X active demo', 'OAuth boundary ready'],
        },
        basePos: [3.35, -1.15, 0.88],
        baseRot: [-0.04, -0.25, -0.03],
        phase: 4.1,
      },
    ];

    const satelliteBackGeo = new THREE.BoxGeometry(1.94, 1.24, 0.05);
    const satelliteBackMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.85,
      roughness: 0.28,
    });
    const satelliteFaceGeo = new THREE.PlaneGeometry(1.88, 1.18);
    disposables.push(satelliteBackGeo, satelliteBackMat, satelliteFaceGeo);

    const satellites = satelliteSpecs.map((item) => {
      const grp = new THREE.Group();
      grp.position.set(...item.basePos);
      grp.rotation.set(...item.baseRot);

      const back = new THREE.Mesh(satelliteBackGeo, satelliteBackMat);
      grp.add(back);

      const cardTex = createSatelliteCardTexture(item.spec, maxAniso);
      const cardMat = new THREE.MeshStandardMaterial({
        map: cardTex,
        roughness: 0.25,
        metalness: 0.05,
        emissive: new THREE.Color(0xffffff),
        emissiveMap: cardTex,
        emissiveIntensity: 0.45,
      });
      const face = new THREE.Mesh(satelliteFaceGeo, cardMat);
      face.position.z = 0.028;
      grp.add(face);

      rootGroup.add(grp);
      disposables.push(cardTex, cardMat);

      return { group: grp, ...item };
    });

    // 3. Subtle Instanced Ambient Depth Particles (96 nodes, low overhead)
    const particleCount = 96;
    const particleGeo = new THREE.OctahedronGeometry(0.028, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      metalness: 0.7,
      roughness: 0.3,
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const dummy = new THREE.Object3D();
    const particleSeeds: Array<{ x: number; y: number; z: number; s: number; speed: number }> = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3.8 + (i % 7) * 0.65;
      const px = Math.cos(angle) * radius + ((i % 3) - 1) * 0.4;
      const py = ((i % 11) - 5) * 0.55;
      const pz = -2.5 + (i % 5) * 0.9;
      const scale = 0.55 + (i % 4) * 0.25;
      particleSeeds.push({ x: px, y: py, z: pz, s: scale, speed: 0.25 + (i % 5) * 0.08 });

      dummy.position.set(px, py, pz);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
    }
    particles.instanceMatrix.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);
    disposables.push(particleGeo, particleMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer listeners
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      _pointerTarget.x = THREE.MathUtils.clamp(nx, -1, 1);
      _pointerTarget.y = THREE.MathUtils.clamp(ny, -1, 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Resize listener
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Animation Loop with Software-WebGL Pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    let currentRotX = 0.08;
    let currentRotY = -0.06;
    let currentCamZ = 8.6;
    let currentCamY = 0.45;

    function tick() {
      if (disposed) return;

      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();
      const scrollP = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

      // Scroll-driven camera approach: dashboard comes sharply into focus
      const targetCamZ = THREE.MathUtils.lerp(8.6, 5.95, scrollP);
      const targetCamY = THREE.MathUtils.lerp(0.45, -0.15, scrollP);
      currentCamZ = THREE.MathUtils.damp(currentCamZ, targetCamZ, 5.5, dt);
      currentCamY = THREE.MathUtils.damp(currentCamY, targetCamY, 5.5, dt);
      camera.position.z = currentCamZ;
      camera.position.y = currentCamY;
      camera.position.x = THREE.MathUtils.damp(
        camera.position.x,
        _pointerTarget.x * 0.35 * (1 - scrollP * 0.5),
        4.5,
        dt
      );
      camera.lookAt(0, -0.25, 0);

      // Smooth damped tilt toward pointer + scroll leveling
      const targetRotY = _pointerTarget.x * 0.18 * (1 - scrollP * 0.65);
      const targetRotX = 0.08 * (1 - scrollP) - _pointerTarget.y * 0.1 * (1 - scrollP * 0.65);
      currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 5.0, dt);
      currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY, 5.0, dt);

      rootGroup.rotation.x = currentRotX;
      rootGroup.rotation.y = currentRotY;
      consoleGroup.position.y = Math.sin(elapsed * 0.9) * 0.04;

      // Orbital ring subtle rotation
      ringMesh.rotation.z = elapsed * 0.08;

      // Satellite float + converge slightly inward on scroll
      for (let i = 0; i < satellites.length; i++) {
        const sat = satellites[i];
        const pull = 1 - scrollP * 0.22;
        sat.group.position.x = sat.basePos[0] * pull;
        sat.group.position.y =
          sat.basePos[1] * pull + Math.sin(elapsed * 1.15 + sat.phase) * 0.08;
        sat.group.position.z = sat.basePos[2] * (1 - scrollP * 0.35);
      }

      // Subtle ambient particle drift
      particles.rotation.y = elapsed * 0.025;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      for (const d of disposables) {
        d.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  if (contextLost) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full"
      aria-hidden="true"
    />
  );
}
