'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';

interface SceneProps {
  children: React.ReactNode;
  className?: string;
  controls?: boolean;
  cameraPosition?: [number, number, number];
  autoRotate?: boolean;
}

export const Scene = ({
  children,
  className = '',
  controls = false,
  cameraPosition = [0, 0, 5],
  autoRotate = false,
}: SceneProps) => {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: cameraPosition, fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true }}
        style={{ background: 'transparent' }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <directionalLight position={[-5, -5, -5]} intensity={0.3} />
          <pointLight position={[0, 0, 5]} intensity={0.5} />
          {children}
          {controls && <OrbitControls enableZoom={false} enablePan={false} autoRotate={autoRotate} autoRotateSpeed={1} />}
        </Suspense>
      </Canvas>
    </div>
  );
};
