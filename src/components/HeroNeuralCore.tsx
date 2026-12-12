import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

interface HeroNeuralCoreProps {
  scrollProgressRef: MutableRefObject<number>;
}

interface EdgeRecord {
  a: number;
  b: number;
  isViolet: boolean;
}

interface NeighborLink {
  edgeIdx: number;
  neighbor: number;
  forward: boolean;
}

interface ActiveSignal {
  edgeIdx: number;
  forward: boolean;
  progress: number;
  speed: number;
  hopsRemaining: number;
  intensity: number;
}

const NODE_VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aBaseSize;
  attribute float aBaseBrightness;
  attribute float aColorMix;
  attribute float aPulse;

  uniform float uTime;
  uniform float uPointScale;

  varying float vBrightness;
  varying float vColorMix;
  varying float vPulse;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float breathe = 0.5 + 0.5 * sin(uTime * aSpeed + aPhase);
    float microShimmer = 0.5 + 0.5 * sin(uTime * (aSpeed * 2.1 + 0.7) + aPhase * 1.7);

    // Depth factor so foreground neurons appear brighter and background ones subtler
    float depthFactor = clamp((mvPosition.z + 7.4) / 3.4, 0.38, 1.15);

    float dynamicScale = 0.92 + 0.24 * breathe + 0.52 * aPulse;
    gl_PointSize = clamp((aBaseSize * dynamicScale * uPointScale) / max(1.0, -mvPosition.z), 4.0, 52.0);

    vBrightness = clamp(
      (aBaseBrightness + 0.28 * breathe + 0.08 * microShimmer + 0.58 * aPulse) * depthFactor,
      0.24,
      1.35
    );
    vColorMix = aColorMix;
    vPulse = aPulse;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
  varying float vBrightness;
  varying float vColorMix;
  varying float vPulse;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Crisp luminous core surrounded by a soft plasma halo
    float core = smoothstep(0.24, 0.0, dist);
    float halo = pow(clamp(1.0 - dist * 2.0, 0.0, 1.0), 2.1);

    vec3 cyanTint = vec3(0.16, 0.85, 0.96);
    vec3 iceTint = vec3(0.75, 0.95, 1.0);
    vec3 violetTint = vec3(0.66, 0.52, 0.98);

    vec3 haloColor = mix(cyanTint, violetTint, vColorMix);
    vec3 finalColor = mix(haloColor, iceTint, clamp(core * 0.78 + vPulse * 0.4, 0.0, 1.0));

    float alpha = (halo * 0.58 + core * 0.72) * vBrightness;
    gl_FragColor = vec4(finalColor, clamp(alpha, 0.0, 1.0));
  }
`;

const LINK_VERTEX_SHADER = /* glsl */ `
  attribute float aEdgeProgress;
  attribute float aBaseAlpha;
  attribute float aSignalPos;
  attribute float aSignalDir;
  attribute float aSignalIntensity;
  attribute float aVioletTint;

  varying float vProgress;
  varying float vBaseAlpha;
  varying float vSignalPos;
  varying float vSignalDir;
  varying float vSignalIntensity;
  varying float vVioletTint;
  varying float vDepth;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vDepth = clamp((mvPosition.z + 7.4) / 3.4, 0.42, 1.08);
    vProgress = aEdgeProgress;
    vBaseAlpha = aBaseAlpha;
    vSignalPos = aSignalPos;
    vSignalDir = aSignalDir;
    vSignalIntensity = aSignalIntensity;
    vVioletTint = aVioletTint;

    gl_Position = projectionMatrix * mvPosition;
  }
`;

const LINK_FRAGMENT_SHADER = /* glsl */ `
  varying float vProgress;
  varying float vBaseAlpha;
  varying float vSignalPos;
  varying float vSignalDir;
  varying float vSignalIntensity;
  varying float vVioletTint;
  varying float vDepth;

  void main() {
    vec3 baseBlue = vec3(0.32, 0.64, 0.98);
    vec3 signalCyan = vec3(0.45, 0.94, 1.0);
    vec3 signalIce = vec3(0.88, 0.98, 1.0);
    vec3 violetColor = vec3(0.64, 0.46, 0.98);

    vec3 lineBase = mix(baseBlue, violetColor, vVioletTint * 0.65);

    float pulse = 0.0;
    float headCore = 0.0;

    if (vSignalIntensity > 0.005 && vSignalPos >= -0.3 && vSignalPos <= 1.3) {
      // Signed offset relative to moving signal head along edge direction
      float rel = vSignalDir > 0.0 ? (vProgress - vSignalPos) : (vSignalPos - vProgress);
      if (rel <= 0.06 && rel >= -0.42) {
        float trail = rel <= 0.0 ? exp(rel * 8.5) : exp(-rel * 38.0);
        headCore = smoothstep(0.065, 0.0, abs(rel));
        pulse = (trail * 0.72 + headCore * 0.55) * vSignalIntensity;
      }
    }

    float energizedTrack = vSignalIntensity * 0.16;
    float alpha = (vBaseAlpha + energizedTrack + pulse) * vDepth;

    vec3 signalColor = mix(signalCyan, violetColor, vVioletTint * 0.45);
    signalColor = mix(signalColor, signalIce, headCore * 0.75);
    vec3 color = mix(lineBase, signalColor, clamp(pulse * 1.15, 0.0, 1.0));

    gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.98));
  }
`;

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  uniform float uPointScale;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp((uPointScale * 0.36) / max(1.0, -mvPosition.z), 2.0, 14.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, d) * 0.58;
    gl_FragColor = vec4(0.58, 0.82, 1.0, alpha);
  }
`;

export default function HeroNeuralCore({
  scrollProgressRef,
}: HeroNeuralCoreProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const initialDpr = Math.min(window.devicePixelRatio || 1, 2);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.65);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(initialDpr);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const computePointScale = (h: number, dpr: number) =>
      Math.max(72, Math.min(126, h * 0.175)) * dpr;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Outer geodesic neural lattice
    const outerGeo = new THREE.IcosahedronGeometry(1.55, 2);
    const outerWire = new THREE.WireframeGeometry(outerGeo);
    const outerMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const outerMesh = new THREE.LineSegments(outerWire, outerMat);
    rootGroup.add(outerMesh);

    // 2. Inner high-energy violet-blue core
    const innerGeo = new THREE.IcosahedronGeometry(0.95, 1);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.56,
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMat);
    rootGroup.add(innerMesh);

    // Subtle solid translucent nucleus
    const coreSphereGeo = new THREE.SphereGeometry(0.72, 32, 32);
    const coreSphereMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.2,
    });
    const coreSphere = new THREE.Mesh(coreSphereGeo, coreSphereMat);
    rootGroup.add(coreSphere);

    // 3. Interconnected neural nodes on balanced 3D Fibonacci orbital shells
    const nodeCount = 62;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodePhases = new Float32Array(nodeCount);
    const nodeSpeeds = new Float32Array(nodeCount);
    const nodeBaseSizes = new Float32Array(nodeCount);
    const nodeBaseBrightness = new Float32Array(nodeCount);
    const nodeColorMix = new Float32Array(nodeCount);
    const nodePulses = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.sin(phi) * Math.sin(theta),
        Math.cos(phi)
      ).normalize();
      const radius = 1.56 + (i % 4) * 0.1;

      nodePositions[i * 3] = dir.x * radius;
      nodePositions[i * 3 + 1] = dir.y * radius;
      nodePositions[i * 3 + 2] = dir.z * radius;

      nodePhases[i] = i * 1.37;
      nodeSpeeds[i] = 1.05 + (i % 7) * 0.21;
      nodeBaseSizes[i] = 0.85 + (i % 5) * 0.14;
      nodeBaseBrightness[i] = 0.4 + (i % 4) * 0.08;
      nodeColorMix[i] = i % 5 === 0 ? 0.85 : i % 3 === 0 ? 0.2 : 0;
      nodePulses[i] = i % 9 === 0 ? 0.5 : 0;
    }

    const nodePulseAttr = new THREE.BufferAttribute(nodePulses, 1);
    nodePulseAttr.setUsage(THREE.DynamicDrawUsage);

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
    nodesGeo.setAttribute('aPhase', new THREE.BufferAttribute(nodePhases, 1));
    nodesGeo.setAttribute('aSpeed', new THREE.BufferAttribute(nodeSpeeds, 1));
    nodesGeo.setAttribute('aBaseSize', new THREE.BufferAttribute(nodeBaseSizes, 1));
    nodesGeo.setAttribute(
      'aBaseBrightness',
      new THREE.BufferAttribute(nodeBaseBrightness, 1)
    );
    nodesGeo.setAttribute(
      'aColorMix',
      new THREE.BufferAttribute(nodeColorMix, 1)
    );
    nodesGeo.setAttribute('aPulse', nodePulseAttr);

    const nodesMat = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uPointScale: { value: computePointScale(height, initialDpr) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const nodesPoints = new THREE.Points(nodesGeo, nodesMat);
    rootGroup.add(nodesPoints);

    // Build synaptic network edges and adjacency graph for cascading signal pulses
    const edges: EdgeRecord[] = [];
    const adjacency: NeighborLink[][] = Array.from(
      { length: nodeCount },
      () => []
    );

    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const ax = nodePositions[i * 3];
        const ay = nodePositions[i * 3 + 1];
        const az = nodePositions[i * 3 + 2];
        const bx = nodePositions[j * 3];
        const by = nodePositions[j * 3 + 1];
        const bz = nodePositions[j * 3 + 2];
        const dist = Math.hypot(ax - bx, ay - by, az - bz);
        if (dist < 1.24) {
          const edgeIdx = edges.length;
          edges.push({
            a: i,
            b: j,
            isViolet: (i + j) % 5 === 0,
          });
          adjacency[i].push({ edgeIdx, neighbor: j, forward: true });
          adjacency[j].push({ edgeIdx, neighbor: i, forward: false });
        }
      }
    }

    const edgeCount = edges.length;
    const linkPositions = new Float32Array(edgeCount * 6);
    const linkProgress = new Float32Array(edgeCount * 2);
    const linkBaseAlpha = new Float32Array(edgeCount * 2);
    const linkSignalPos = new Float32Array(edgeCount * 2);
    const linkSignalDir = new Float32Array(edgeCount * 2);
    const linkSignalIntensity = new Float32Array(edgeCount * 2);
    const linkVioletTint = new Float32Array(edgeCount * 2);

    for (let e = 0; e < edgeCount; e++) {
      const { a, b, isViolet } = edges[e];
      linkPositions[e * 6] = nodePositions[a * 3];
      linkPositions[e * 6 + 1] = nodePositions[a * 3 + 1];
      linkPositions[e * 6 + 2] = nodePositions[a * 3 + 2];
      linkPositions[e * 6 + 3] = nodePositions[b * 3];
      linkPositions[e * 6 + 4] = nodePositions[b * 3 + 1];
      linkPositions[e * 6 + 5] = nodePositions[b * 3 + 2];

      linkProgress[e * 2] = 0;
      linkProgress[e * 2 + 1] = 1;

      const baseA = 0.2 + (e % 4) * 0.035;
      linkBaseAlpha[e * 2] = baseA;
      linkBaseAlpha[e * 2 + 1] = baseA;

      linkSignalPos[e * 2] = -1;
      linkSignalPos[e * 2 + 1] = -1;
      linkSignalDir[e * 2] = 1;
      linkSignalDir[e * 2 + 1] = 1;
      linkSignalIntensity[e * 2] = 0;
      linkSignalIntensity[e * 2 + 1] = 0;

      const vTint = isViolet ? 0.85 : 0;
      linkVioletTint[e * 2] = vTint;
      linkVioletTint[e * 2 + 1] = vTint;
    }

    const signalPosAttr = new THREE.BufferAttribute(linkSignalPos, 1);
    signalPosAttr.setUsage(THREE.DynamicDrawUsage);
    const signalDirAttr = new THREE.BufferAttribute(linkSignalDir, 1);
    signalDirAttr.setUsage(THREE.DynamicDrawUsage);
    const signalIntensityAttr = new THREE.BufferAttribute(
      linkSignalIntensity,
      1
    );
    signalIntensityAttr.setUsage(THREE.DynamicDrawUsage);

    const linksGeo = new THREE.BufferGeometry();
    linksGeo.setAttribute('position', new THREE.BufferAttribute(linkPositions, 3));
    linksGeo.setAttribute(
      'aEdgeProgress',
      new THREE.BufferAttribute(linkProgress, 1)
    );
    linksGeo.setAttribute(
      'aBaseAlpha',
      new THREE.BufferAttribute(linkBaseAlpha, 1)
    );
    linksGeo.setAttribute('aSignalPos', signalPosAttr);
    linksGeo.setAttribute('aSignalDir', signalDirAttr);
    linksGeo.setAttribute('aSignalIntensity', signalIntensityAttr);
    linksGeo.setAttribute(
      'aVioletTint',
      new THREE.BufferAttribute(linkVioletTint, 1)
    );

    const linksMat = new THREE.ShaderMaterial({
      vertexShader: LINK_VERTEX_SHADER,
      fragmentShader: LINK_FRAGMENT_SHADER,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const linksMesh = new THREE.LineSegments(linksGeo, linksMat);
    rootGroup.add(linksMesh);

    // Travelling synaptic signal state & helper
    const activeSignals: ActiveSignal[] = [];
    const targetConcurrentSignals = 9;
    let spawnCooldown = 0;

    const launchSignalFromNode = (
      startNode: number,
      avoidNode: number,
      hopsRemaining: number,
      intensity: number
    ) => {
      const options = adjacency[startNode];
      if (!options || options.length === 0) return;

      // Prefer neighbors not already saturated or immediately backtracking
      const filtered = options.filter(
        (opt) =>
          opt.neighbor !== avoidNode &&
          !activeSignals.some((sig) => sig.edgeIdx === opt.edgeIdx)
      );
      const pool = filtered.length > 0 ? filtered : options;
      const pick = pool[Math.floor(Math.random() * pool.length)];

      nodePulses[startNode] = Math.min(1, nodePulses[startNode] + 0.65 * intensity);
      activeSignals.push({
        edgeIdx: pick.edgeIdx,
        forward: pick.forward,
        progress: 0,
        speed: 1.25 + Math.random() * 0.75,
        hopsRemaining,
        intensity,
      });
    };

    // Seed initial staggered signals across different parts of the sphere
    if (edgeCount > 0) {
      for (let s = 0; s < 6; s++) {
        const seedNode = (s * 10) % nodeCount;
        launchSignalFromNode(seedNode, -1, 2 + (s % 2), 0.9);
        if (activeSignals[s]) {
          activeSignals[s].progress = (s * 0.16) % 0.85;
        }
      }
    }

    // 4. Dual gyroscopic orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.012, 12, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.36, Math.PI * 0.14, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.42, 0.01, 12, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.3, 0);
    rootGroup.add(ring2);

    // 5. Ambient orbiting data particles constrained safely inside the rotational envelope
    const particleCount = 120;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.95 + Math.random() * 0.65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      uniforms: {
        uPointScale: { value: computePointScale(height, initialDpr) },
      },
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    // Mouse parallax & visibility tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h);
      const scale = computePointScale(h, dpr);
      nodesMat.uniforms.uPointScale.value = scale;
      particleMat.uniforms.uPointScale.value = scale;
    };

    const observer = new IntersectionObserver((entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible && !rafId && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    });
    observer.observe(container);

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      pointer.x += (pointer.targetX - pointer.x) * (1 - Math.exp(-dt * 4));
      pointer.y += (pointer.targetY - pointer.y) * (1 - Math.exp(-dt * 4));

      const scrollP = scrollProgressRef.current;

      rootGroup.rotation.y =
        elapsed * 0.22 + scrollP * Math.PI * 0.9 + pointer.x * 0.42;
      rootGroup.rotation.x =
        Math.sin(elapsed * 0.35) * 0.12 + scrollP * 0.55 + pointer.y * 0.3;
      rootGroup.scale.setScalar(1 + scrollP * 0.1);

      innerMesh.rotation.y = -elapsed * 0.38;
      innerMesh.rotation.z = elapsed * 0.2;
      coreSphere.scale.setScalar(1 + Math.sin(elapsed * 2.1) * 0.05);

      ring1.rotation.z = elapsed * 0.28;
      ring2.rotation.z = -elapsed * 0.22;

      particleCloud.rotation.y = -elapsed * 0.08 + pointer.x * 0.15;
      particleCloud.rotation.x = pointer.y * 0.1;

      // Decay neuron arrival excitation smoothly
      for (let i = 0; i < nodeCount; i++) {
        if (nodePulses[i] > 0.001) {
          nodePulses[i] = Math.max(0, nodePulses[i] - dt * 1.35);
        }
      }

      // Reset dynamic per-edge signal arrays cleanly before writing active pulses
      linkSignalIntensity.fill(0);
      linkSignalPos.fill(-1);

      // Advance travelling signals and branch on arrival
      for (let s = activeSignals.length - 1; s >= 0; s--) {
        const sig = activeSignals[s];
        sig.progress += dt * sig.speed;

        if (sig.progress >= 1.28) {
          activeSignals.splice(s, 1);
          continue;
        }

        // Trigger arrival burst & branching cascade right when head reaches target neuron
        const edge = edges[sig.edgeIdx];
        if (edge && sig.progress >= 0.98 && sig.progress - dt * sig.speed < 0.98) {
          const targetNode = sig.forward ? edge.b : edge.a;
          const originNode = sig.forward ? edge.a : edge.b;
          nodePulses[targetNode] = 1;

          if (sig.hopsRemaining > 0 && activeSignals.length < 14) {
            const branchCount = Math.random() < 0.34 ? 2 : 1;
            for (let b = 0; b < branchCount; b++) {
              launchSignalFromNode(
                targetNode,
                originNode,
                sig.hopsRemaining - 1,
                Math.max(0.55, sig.intensity * 0.88)
              );
            }
          }
        }

        const dir = sig.forward ? 1 : -1;
        const pos = sig.forward ? sig.progress : 1 - sig.progress;
        const fadeOut =
          sig.progress > 1 ? Math.max(0, 1 - (sig.progress - 1) / 0.28) : 1;
        const effIntensity = sig.intensity * fadeOut;

        const vIdx = sig.edgeIdx * 2;
        if (effIntensity > linkSignalIntensity[vIdx]) {
          linkSignalPos[vIdx] = pos;
          linkSignalPos[vIdx + 1] = pos;
          linkSignalDir[vIdx] = dir;
          linkSignalDir[vIdx + 1] = dir;
          linkSignalIntensity[vIdx] = effIntensity;
          linkSignalIntensity[vIdx + 1] = effIntensity;
        }
      }

      // Keep network organically lively with staggered new signal sparks
      spawnCooldown -= dt;
      if (
        edgeCount > 0 &&
        activeSignals.length < targetConcurrentSignals &&
        spawnCooldown <= 0
      ) {
        const randomStart = Math.floor(Math.random() * nodeCount);
        launchSignalFromNode(
          randomStart,
          -1,
          2 + Math.floor(Math.random() * 2),
          0.78 + Math.random() * 0.22
        );
        spawnCooldown = 0.22 + Math.random() * 0.28;
      }

      nodesMat.uniforms.uTime.value = elapsed;
      nodePulseAttr.needsUpdate = true;
      signalPosAttr.needsUpdate = true;
      signalDirAttr.needsUpdate = true;
      signalIntensityAttr.needsUpdate = true;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (!document.hidden && isVisible && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);

      outerGeo.dispose();
      outerWire.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      coreSphereGeo.dispose();
      coreSphereMat.dispose();
      nodesGeo.dispose();
      nodesMat.dispose();
      linksGeo.dispose();
      linksMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full"
      aria-hidden="true"
    />
  );
}
