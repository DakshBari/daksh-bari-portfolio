import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  probeWebGL,
  useIsMobileViewport,
  usePrefersReducedMotion,
} from '../../utils/webgl';
import { HeroOrbitalFallback } from './HeroOrbitalFallback';

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    return () => {
      scene.environment = null;
      envTarget.dispose();
    };
  }, [gl, scene]);

  return null;
}

function PrecisionOrbitalSculpture({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Group>(null);
  const ringBRef = useRef<THREE.Group>(null);
  const ringCRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particleData = useMemo(() => {
    const count = isMobile ? 64 : 130;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const violet = new THREE.Color('#A78BFA');
    const orange = new THREE.Color('#FF793F');

    for (let i = 0; i < count; i++) {
      const radius = 2.1 + Math.random() * 2.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const c = i % 4 === 0 ? orange : violet;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions, colors };
  }, [isMobile]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrollProgress =
      typeof window !== 'undefined'
        ? Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)
        : 0;

    if (rootRef.current) {
      const targetRotY = reducedMotion
        ? 0
        : state.pointer.x * 0.35 + scrollProgress * 0.45;
      const targetRotX = reducedMotion
        ? 0
        : -state.pointer.y * 0.25 + scrollProgress * 0.18;

      rootRef.current.rotation.y = THREE.MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        4,
        dt
      );
      rootRef.current.rotation.x = THREE.MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        4,
        dt
      );
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        reducedMotion ? 0 : Math.sin(state.clock.elapsedTime * 0.8) * 0.08 - scrollProgress * 0.25,
        4,
        dt
      );
    }

    if (reducedMotion) return;

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22;
      coreRef.current.rotation.x += dt * 0.1;
    }
    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= dt * 0.35;
      innerCoreRef.current.rotation.z += dt * 0.18;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.24;
      ringARef.current.rotation.x += dt * 0.06;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.19;
      ringBRef.current.rotation.y += dt * 0.08;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.x -= dt * 0.16;
      ringCRef.current.rotation.y -= dt * 0.14;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * 0.04;
    }
  });

  return (
    <group ref={rootRef} scale={isMobile ? 0.84 : 1}>
      {/* Faceted Dark Titanium Metallic Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshStandardMaterial
          color="#171522"
          metalness={0.92}
          roughness={0.18}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Geodesic Violet Lattice Frame */}
      <mesh scale={1.04}>
        <icosahedronGeometry args={[0.92, 0]} />
        <meshBasicMaterial
          color="#8B5CF6"
          wireframe
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Inner Warm Orange Core Nucleus */}
      <mesh ref={innerCoreRef}>
        <octahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial
          color="#FF793F"
          emissive="#FF793F"
          emissiveIntensity={1.6}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      {/* Precision Axial Spindle */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 3.2, 16]} />
        <meshStandardMaterial color="#2C273D" metalness={0.95} roughness={0.22} />
      </mesh>

      {/* Orbital Ring A — Brushed Dark Titanium + Violet Node */}
      <group ref={ringARef} rotation={[0.55, 0.25, 0]}>
        <mesh>
          <torusGeometry args={[1.55, 0.032, 20, 96]} />
          <meshStandardMaterial
            color="#262238"
            metalness={0.95}
            roughness={0.2}
            envMapIntensity={1.6}
          />
        </mesh>
        <mesh position={[1.55, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial
            color="#A78BFA"
            emissive="#8B5CF6"
            emissiveIntensity={1.8}
            roughness={0.2}
          />
        </mesh>
        <mesh position={[-1.55, 0, 0]}>
          <octahedronGeometry args={[0.07, 0]} />
          <meshStandardMaterial color="#F5F3FA" metalness={0.9} roughness={0.15} />
        </mesh>
      </group>

      {/* Orbital Ring B — Anodized Violet Ring + Orange Node */}
      <group ref={ringBRef} rotation={[-0.78, 0.52, 0.35]}>
        <mesh>
          <torusGeometry args={[1.88, 0.024, 16, 100]} />
          <meshStandardMaterial
            color="#5B21B6"
            emissive="#8B5CF6"
            emissiveIntensity={0.45}
            metalness={0.85}
            roughness={0.28}
          />
        </mesh>
        <mesh position={[0, 1.88, 0]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial
            color="#FF793F"
            emissive="#FF793F"
            emissiveIntensity={2.0}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Orbital Ring C — Fine Outer Gyroscopic Collar */}
      <group ref={ringCRef} rotation={[1.15, -0.45, 0.2]}>
        <mesh>
          <torusGeometry args={[2.22, 0.014, 12, 110]} />
          <meshStandardMaterial
            color="#FF9A5C"
            emissive="#FF793F"
            emissiveIntensity={0.55}
            metalness={0.88}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Surrounding Depth Micro-Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleData.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleData.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export default function HeroOrbitalScene() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();
  const [capabilities] = useState(() => probeWebGL());
  const [contextLost, setContextLost] = useState(false);

  if (!capabilities.supported || contextLost) {
    return <HeroOrbitalFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroOrbitalFallback />}>
      <Canvas
        dpr={capabilities.isSoftwareGl ? 1 : [1, 1.75]}
        camera={{ position: [0, 0, 5.8], fov: 42 }}
        gl={{
          antialias: !capabilities.isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.outputColorSpace = THREE.SRGBColorSpace;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.15;

          const dom = gl.domElement;
          dom.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          dom.addEventListener('webglcontextrestored', () => {
            setContextLost(false);
          });
        }}
        className="w-full h-full"
      >
        <StudioEnvironment />
        <hemisphereLight args={['#A78BFA', '#08080C', 0.45]} />
        <directionalLight position={[4, 4, 5]} intensity={1.8} color="#F5F3FA" />
        <pointLight position={[-4, 2.5, 3]} intensity={14} distance={14} color="#8B5CF6" />
        <pointLight position={[3.5, -2.5, 2.5]} intensity={11} distance={12} color="#FF793F" />

        <PrecisionOrbitalSculpture
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
