'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

export const FloatingBooks = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Book 1 - Main book */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[-0.8, 0.2, 0]} castShadow>
          <boxGeometry args={[1.2, 0.15, 0.8]} />
          <meshStandardMaterial color="#2563EB" />
        </mesh>
        {/* Pages */}
        <mesh position={[-0.8, 0.25, 0]}>
          <boxGeometry args={[1.1, 0.05, 0.7]} />
          <meshStandardMaterial color="#F8FAFC" />
        </mesh>
      </Float>

      {/* Book 2 */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[0.8, -0.3, 0.3]} rotation={[0.2, 0.3, 0.1]} castShadow>
          <boxGeometry args={[1, 0.12, 0.7]} />
          <meshStandardMaterial color="#10B981" />
        </mesh>
        <mesh position={[0.8, -0.25, 0.3]} rotation={[0.2, 0.3, 0.1]}>
          <boxGeometry args={[0.9, 0.04, 0.6]} />
          <meshStandardMaterial color="#F8FAFC" />
        </mesh>
      </Float>

      {/* Book 3 - Standing */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.4}>
        <mesh position={[-0.3, -0.5, -0.5]} rotation={[0, 0.2, 0.3]} castShadow>
          <boxGeometry args={[0.15, 0.9, 0.6]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
      </Float>

      {/* Book 4 */}
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh position={[0.4, 0.5, -0.4]} rotation={[-0.1, -0.2, 0]} castShadow>
          <boxGeometry args={[0.9, 0.1, 0.6]} />
          <meshStandardMaterial color="#7C3AED" />
        </mesh>
      </Float>
    </group>
  );
};
