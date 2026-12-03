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

const StudioOrbitalStage = ({ scrollProgressRef }) => {
  const rigRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const horizonRingRef = useRef(null);
  const facetsRef = useRef(null);
  const smoothProgress = useRef(0);

  // Restrained perimeter metallic accents kept clear of the central portrait silhouette
  const facetPositions = useMemo(() => {
    const coords = [
      [-2.55, 0.95, -0.7],
      [2.65, 0.72, -0.5],
      [-2.25, -1.05, -0.9],
      [2.35, -0.95, -0.8],
      [0.0, 1.85, -1.35],
      [0.0, -1.8, -1.2],
    ];
    return coords.map((pos, idx) => ({
      pos,
      scale: idx % 2 === 0 ? 0.068 : 0.048,
      speedOffset: idx * 0.85,
    }));
  }, []);

  useFrame((state, delta) => {
    const targetProgress = scrollProgressRef?.current ?? 0;
    smoothProgress.current = THREE.MathUtils.damp(
      smoothProgress.current,
      targetProgress,
      5,
      delta
    );

    const p = smoothProgress.current;
    const t = state.clock.getElapsedTime();

    if (rigRef.current) {
      const targetRotY = p * Math.PI * 0.7 + state.pointer.x * 0.28;
      const targetRotX = p * 0.22 - state.pointer.y * 0.16;
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        targetRotY,
        4.2,
        delta
      );
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        targetRotX,
        4.2,
        delta
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.075 + p * Math.PI * 0.65;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.105 - p * Math.PI * 0.85;
    }

    if (horizonRingRef.current) {
      horizonRingRef.current.rotation.z = t * 0.04 + p * Math.PI * 0.35;
    }

    if (facetsRef.current) {
      facetsRef.current.children.forEach((child, idx) => {
        const offset = idx * 0.9;
        child.rotation.x = t * 0.35 + offset;
        child.rotation.y = t * 0.45 + p * Math.PI;
        child.position.y += Math.sin(t * 1.1 + offset) * 0.0008;
      });
    }

    // Subtle mouse-responsive + scroll-linked camera depth
    const desiredX = state.pointer.x * 0.16;
    const desiredY = state.pointer.y * 0.1;
    const desiredZ = 5.45 - Math.sin(p * Math.PI) * 0.38;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, desiredX, 3.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, desiredY, 3.5, delta);
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, desiredZ, 4, delta);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={rigRef} position={[0, 0.05, 0]}>
      <Float speed={1.15} rotationIntensity={0.12} floatIntensity={0.22}>
        {/* Primary brushed-silver architectural ring */}
        <mesh ref={outerRingRef} rotation={[0.42, 0.22, 0]}>
          <torusGeometry args={[2.32, 0.011, 20, 140]} />
          <meshStandardMaterial
            color="#f4f4f5"
            metalness={0.92}
            roughness={0.16}
            transparent
            opacity={0.62}
          />
        </mesh>

        {/* Secondary fine titanium orbital halo */}
        <mesh ref={innerRingRef} rotation={[1.08, -0.32, 0.25]}>
          <torusGeometry args={[1.95, 0.007, 16, 120]} />
          <meshStandardMaterial
            color="#a1a1aa"
            metalness={0.86}
            roughness={0.22}
            transparent
            opacity={0.44}
          />
        </mesh>

        {/* Distant deep architectural horizon ring */}
        <mesh ref={horizonRingRef} rotation={[1.38, 0.14, 0.35]}>
          <torusGeometry args={[2.86, 0.005, 16, 140]} />
          <meshStandardMaterial
            color="#71717a"
            metalness={0.8}
            roughness={0.3}
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Restrained floating metallic octahedrons around outer perimeter */}
        <group ref={facetsRef}>
          {facetPositions.map((item, idx) => (
            <mesh key={idx} position={item.pos} scale={item.scale}>
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#f4f4f5' : '#a1a1aa'}
                metalness={0.95}
                roughness={0.14}
                emissive="#ffffff"
                emissiveIntensity={idx % 2 === 0 ? 0.18 : 0.08}
              />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  );
};

export default function Scene({ scrollProgressRef }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.45], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.48} />
            <directionalLight position={[4, 5, 4]} intensity={2.2} color="#ffffff" />
            <directionalLight position={[-4, -2, -3]} intensity={1.35} color="#a1a1aa" />
            <pointLight position={[0, 1.8, -2.2]} intensity={2.4} color="#f4f4f5" />

            <StudioOrbitalStage scrollProgressRef={scrollProgressRef} />

            {/* Two subtle depth layers of particles */}
            <Sparkles
              count={36}
              scale={[7.2, 4.4, 3.0]}
              size={1.45}
              speed={0.22}
              opacity={0.38}
              color="#f4f4f5"
            />
            <Sparkles
              count={24}
              scale={[8.6, 5.0, 4.5]}
              size={0.95}
              speed={0.14}
              opacity={0.22}
              color="#a1a1aa"
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
