import React, { Component, Suspense, useRef } from 'react';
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
  const smoothProgress = useRef(0);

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
      const targetRotY = p * Math.PI * 0.65 + state.pointer.x * 0.28;
      const targetRotX = p * 0.25 - state.pointer.y * 0.18;
      rigRef.current.rotation.y = THREE.MathUtils.damp(
        rigRef.current.rotation.y,
        targetRotY,
        4,
        delta
      );
      rigRef.current.rotation.x = THREE.MathUtils.damp(
        rigRef.current.rotation.x,
        targetRotX,
        4,
        delta
      );
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.08 + p * Math.PI * 0.6;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.11 - p * Math.PI * 0.8;
    }
  });

  return (
    <group ref={rigRef} position={[0, 0.05, 0]}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.25}>
        {/* Outer subtle brushed-silver architectural ring */}
        <mesh ref={outerRingRef} rotation={[0.42, 0.22, 0]}>
          <torusGeometry args={[2.28, 0.01, 20, 140]} />
          <meshStandardMaterial
            color="#e4e4e7"
            metalness={0.9}
            roughness={0.2}
            transparent
            opacity={0.58}
          />
        </mesh>

        {/* Secondary fine titanium orbital halo */}
        <mesh ref={innerRingRef} rotation={[1.08, -0.32, 0.25]}>
          <torusGeometry args={[1.92, 0.007, 16, 120]} />
          <meshStandardMaterial
            color="#a1a1aa"
            metalness={0.85}
            roughness={0.25}
            transparent
            opacity={0.4}
          />
        </mesh>
      </Float>
    </group>
  );
};

export default function Scene({ scrollProgressRef }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 5.4], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.45} />
            <directionalLight position={[4, 5, 4]} intensity={2} color="#ffffff" />
            <directionalLight position={[-4, -2, -3]} intensity={1.2} color="#94a3b8" />

            <StudioOrbitalStage scrollProgressRef={scrollProgressRef} />

            <Sparkles
              count={42}
              scale={[6.8, 4.2, 3.2]}
              size={1.4}
              speed={0.22}
              opacity={0.35}
              color="#e4e4e7"
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
