'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

export const FloatingPencil = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.4) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
        {/* Pencil body */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 1.2]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
        {/* Pencil tip */}
        <mesh position={[0, 0.65, 0]} castShadow>
          <coneGeometry args={[0.06, 0.15]} />
          <meshStandardMaterial color="#F8FAFC" />
        </mesh>
        {/* Lead */}
        <mesh position={[0, 0.73, 0]} castShadow>
          <coneGeometry args={[0.02, 0.05]} />
          <meshStandardMaterial color="#333" />
        </mesh>
        {/* Eraser */}
        <mesh position={[0, -0.68, 0]} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.08]} />
          <meshStandardMaterial color="#EF4444" />
        </mesh>
        {/* Metal band */}
        <mesh position={[0, -0.63, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 0.04]} />
          <meshStandardMaterial color="#94A3B8" />
        </mesh>
      </Float>
    </group>
  );
};
