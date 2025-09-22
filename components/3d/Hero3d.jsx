import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Environment } from '@react-three/drei';

function FloatingKnot() {
  const ref = useRef(); // Removed TypeScript type annotation
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.3;
  });
  return (
    <Float rotationIntensity={0.6} floatIntensity={0.6}>
      <mesh ref={ref} scale={[1.6, 1.6, 1.6]}>
        <torusKnotGeometry args={[0.6, 0.22, 128, 32]} />
        <meshStandardMaterial metalness={0.9} roughness={0.25} envMapIntensity={1} />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="w-full h-[56vh] md:h-[72vh] rounded-2xl overflow-hidden shadow-2xl">
      <Canvas camera={{ position: [0, 1.2, 3], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <FloatingKnot />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.1} />
      </Canvas>
    </div>
  );
}