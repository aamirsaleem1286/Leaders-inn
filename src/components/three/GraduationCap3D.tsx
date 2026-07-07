'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

export const GraduationCap3D = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={1} rotationIntensity={0.1} floatIntensity={0.3}>
        {/* Cap body - flat square */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <boxGeometry args={[1.2, 0.08, 1.2]} />
          <meshStandardMaterial color="#2563EB" />
        </mesh>
        {/* Cap top */}
        <mesh position={[0, 0.38, 0]} castShadow>
          <boxGeometry args={[0.9, 0.06, 0.9]} />
          <meshStandardMaterial color="#1D4ED8" />
        </mesh>
        {/* Tassel */}
        <mesh position={[0.7, 0.4, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 0.4]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
        {/* Tassel end */}
        <mesh position={[0.7, 0.6, 0]} castShadow>
          <sphereGeometry args={[0.05]} />
          <meshStandardMaterial color="#F59E0B" />
        </mesh>
        {/* Diploma scroll */}
        <group position={[-0.4, -0.2, 0]} rotation={[0.3, 0, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.08, 0.08, 0.5]} />
            <meshStandardMaterial color="#F8FAFC" />
          </mesh>
          <mesh position={[0, 0.28, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.08, 0.05]} />
            <meshStandardMaterial color="#1D4ED8" />
          </mesh>
          <mesh position={[0, -0.28, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.08, 0.05]} />
            <meshStandardMaterial color="#1D4ED8" />
          </mesh>
        </group>
      </Float>
    </group>
  );
};
