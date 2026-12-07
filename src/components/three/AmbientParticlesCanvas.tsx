import { Component, type ReactNode, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  probeWebGL,
  useIsMobileViewport,
  usePrefersReducedMotion,
} from '../../utils/webgl';

class ParticlesErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function AmbientField({
  reducedMotion,
  isMobile,
}: {
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = isMobile ? 65 : 150;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const violet = new THREE.Color('#8B5CF6');
    const softViolet = new THREE.Color('#A78BFA');
    const orange = new THREE.Color('#FF793F');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8;

      const c = i % 6 === 0 ? orange : i % 2 === 0 ? violet : softViolet;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [isMobile]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.015;
    pointsRef.current.position.x = THREE.MathUtils.damp(
      pointsRef.current.position.x,
      state.pointer.x * 0.25,
      2,
      dt
    );
    pointsRef.current.position.y = THREE.MathUtils.damp(
      pointsRef.current.position.y,
      state.pointer.y * 0.18,
      2,
      dt
    );
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function AmbientParticlesCanvas() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobileViewport();
  const [capabilities] = useState(() => probeWebGL());
  const [contextLost, setContextLost] = useState(false);

  if (!capabilities.supported || contextLost || reducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-75"
    >
      <ParticlesErrorBoundary>
        <Canvas
          dpr={capabilities.isSoftwareGl ? 1 : [1, 1.25]}
          camera={{ position: [0, 0, 7], fov: 50 }}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: 'low-power',
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
            gl.domElement.addEventListener('webglcontextrestored', () => {
              setContextLost(false);
            });
          }}
        >
          <AmbientField reducedMotion={reducedMotion} isMobile={isMobile} />
        </Canvas>
      </ParticlesErrorBoundary>
    </div>
  );
}
