import React, { Component, Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

const StudioOrbitalStage = ({ pointerRef }) => {
  const rigRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const horizonRingRef = useRef(null);
  const facetsRef = useRef(null);
  const rimLightRef = useRef(null);
  const keyLightRef = useRef(null);

  const facetConfigs = useMemo(
    () => [
      { base: [-2.58, 0.96, -0.72], scale: 0.074, speed: 1.25, phase: 0.0 },
      { base: [2.64, 0.74, -0.52], scale: 0.056, speed: 1.5, phase: 1.2 },
      { base: [-2.26, -1.04, -0.92], scale: 0.07, speed: 1.15, phase: 2.4 },
      { base: [2.36, -0.94, -0.82], scale: 0.054, speed: 1.4, phase: 3.6 },
      { base: [0.05, 1.92, -1.45], scale: 0.064, speed: 1.3, phase: 4.5 },
      { base: [-0.08, -1.84, -1.25], scale: 0.05, speed: 1.45, phase: 5.4 },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const px = pointerRef?.current?.x ?? 0;
    const py = pointerRef?.current?.y ?? 0;

    // Smooth entrance scale bloom & continuous autonomous motion + damped mouse parallax
    if (rigRef.current) {
      const nextScale = THREE.MathUtils.damp(rigRef.current.scale.x, 1, 3.2, delta);
      rigRef.current.scale.setScalar(nextScale);

      const autoYaw = Math.sin(t * 0.48) * 0.26;
      const autoPitch = Math.cos(t * 0.4) * 0.1;
      const targetRotY = autoYaw + px * 0.34;
      const targetRotX = autoPitch - py * 0.2;

      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        targetRotY,
        5.5,
        delta
      );
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        targetRotX,
        5.5,
        delta
      );
    }

    // Lively independent ring speeds
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.46;
      outerRingRef.current.rotation.y = 0.22 + Math.sin(t * 0.6) * 0.22;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.6;
      innerRingRef.current.rotation.x = 1.08 + Math.cos(t * 0.65) * 0.2;
    }

    if (horizonRingRef.current) {
      horizonRingRef.current.rotation.z = t * 0.3;
      horizonRingRef.current.rotation.y = 0.14 - Math.sin(t * 0.48) * 0.18;
    }

    // Active floating & tumbling diamond facets
    if (facetsRef.current) {
      facetsRef.current.children.forEach((child, idx) => {
        const cfg = facetConfigs[idx];
        if (!cfg) return;
        child.rotation.x = t * cfg.speed * 1.3 + cfg.phase;
        child.rotation.y = t * (cfg.speed * 1.5) + cfg.phase;
        child.position.y = cfg.base[1] + Math.sin(t * 1.85 + cfg.phase) * 0.24;
        child.position.z = cfg.base[2] + Math.cos(t * 1.5 + cfg.phase) * 0.3;
      });
    }

    // Orbiting studio rim light reflections
    if (rimLightRef.current) {
      rimLightRef.current.position.x = Math.sin(t * 0.85) * 3.2;
      rimLightRef.current.position.y = 1.4 + Math.cos(t * 0.72) * 1.0;
      rimLightRef.current.intensity = 2.25 + Math.sin(t * 1.4) * 0.65;
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 2.15 + Math.cos(t * 1.0) * 0.35;
    }

    const desiredX = px * 0.24 + Math.sin(t * 0.48) * 0.1;
    const desiredY = py * 0.15 + Math.cos(t * 0.42) * 0.06;
    const desiredZ = 5.45 + Math.sin(t * 0.55) * 0.18;

    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, desiredX, 5.2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, desiredY, 5.2, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, desiredZ, 5.2, delta);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <>
      <ambientLight intensity={0.48} />
      <directionalLight ref={keyLightRef} position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-4, -2, -3]} intensity={1.35} color="#a1a1aa" />
      <pointLight ref={rimLightRef} position={[0, 1.8, -2.2]} intensity={2.4} color="#f4f4f5" />

      <group ref={rigRef} position={[0, 0.05, 0]} scale={0.85}>
        <Float speed={2.2} rotationIntensity={0.14} floatIntensity={0.28}>
          <mesh ref={outerRingRef} rotation={[0.42, 0.22, 0]}>
            <torusGeometry args={[2.32, 0.011, 20, 140]} />
            <meshStandardMaterial
              color="#f4f4f5"
              metalness={0.92}
              roughness={0.16}
              transparent
              opacity={0.68}
            />
          </mesh>

          <mesh ref={innerRingRef} rotation={[1.08, -0.32, 0.25]}>
            <torusGeometry args={[1.95, 0.007, 16, 120]} />
            <meshStandardMaterial
              color="#a1a1aa"
              metalness={0.86}
              roughness={0.22}
              transparent
              opacity={0.5}
            />
          </mesh>

          <mesh ref={horizonRingRef} rotation={[1.38, 0.14, 0.35]}>
            <torusGeometry args={[2.86, 0.005, 16, 140]} />
            <meshStandardMaterial
              color="#71717a"
              metalness={0.8}
              roughness={0.3}
              transparent
              opacity={0.4}
            />
          </mesh>

          <group ref={facetsRef}>
            {facetConfigs.map((cfg, idx) => (
              <mesh key={idx} position={cfg.base} scale={cfg.scale}>
                <octahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                  color={idx % 2 === 0 ? '#f4f4f5' : '#a1a1aa'}
                  metalness={0.95}
                  roughness={0.14}
                  emissive="#ffffff"
                  emissiveIntensity={idx % 2 === 0 ? 0.22 : 0.1}
                />
              </mesh>
            ))}
          </group>
        </Float>
      </group>
    </>
  );
};

export default function Scene({ pointerRef, isVisible = true }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          frameloop={isVisible ? 'always' : 'demand'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.45], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <StudioOrbitalStage pointerRef={pointerRef} />

            <Sparkles
              count={32}
              scale={[7.2, 4.4, 3.0]}
              size={1.5}
              speed={0.75}
              opacity={0.45}
              color="#f4f4f5"
            />
            <Sparkles
              count={20}
              scale={[8.6, 5.0, 4.5]}
              size={1.0}
              speed={0.48}
              opacity={0.28}
              color="#a1a1aa"
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
