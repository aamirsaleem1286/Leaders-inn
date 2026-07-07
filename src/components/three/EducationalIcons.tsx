'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float } from '@react-three/drei';

const IconItem = ({
  children,
  position,
  speed = 1,
}: {
  children: React.ReactNode;
  position: [number, number, number];
  speed?: number;
}) => {
  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={position}>{children}</group>
    </Float>
  );
};

export const EducationalIcons = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Book */}
      <IconItem position={[-2, 1, 0]} speed={1.2}>
        <mesh castShadow>
          <boxGeometry args={[0.6, 0.08, 0.45]} />
          <meshStandardMaterial color="#2563EB" />
        </mesh>
      </IconItem>

      {/* Apple (teacher) */}
      <IconItem position={[2, 0.5, 0.5]} speed={0.8}>
        <mesh castShadow>
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial color="#EF4444" />
        </mesh>
        <mesh position={[0.05, 0.22, 0]} castShadow>
          <cylinderGeometry args={[0.015, 0.015, 0.08]} />
          <meshStandardMaterial color="#65A30D" />
        </mesh>
      </IconItem>

      {/* Trophy */}
      <IconItem position={[0, -1, 0.5]} speed={1.5}>
        <group>
          <mesh castShadow>
            <cylinderGeometry args={[0.1, 0.15, 0.2, 8]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
          <mesh position={[0, -0.15, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.06, 0.04]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
          <mesh position={[0, -0.22, 0]} castShadow>
            <boxGeometry args={[0.2, 0.03, 0.12]} />
            <meshStandardMaterial color="#F59E0B" />
          </mesh>
        </group>
      </IconItem>

      {/* Graduation hat */}
      <IconItem position={[1.5, -0.5, -0.5]} speed={1}>
        <group>
          <mesh position={[0, 0.15, 0]} castShadow>
            <boxGeometry args={[0.4, 0.04, 0.4]} />
            <meshStandardMaterial color="#1D4ED8" />
          </mesh>
          <mesh position={[0, 0.2, 0]} castShadow>
            <boxGeometry args={[0.25, 0.03, 0.25]} />
            <meshStandardMaterial color="#2563EB" />
          </mesh>
        </group>
      </IconItem>

      {/* Ruler */}
      <IconItem position={[-1.5, -0.8, 0.3]} speed={0.9}>
        <mesh castShadow>
          <boxGeometry args={[0.5, 0.02, 0.08]} />
          <meshStandardMaterial color="#FCD34D" />
        </mesh>
      </IconItem>

      {/* Lightbulb */}
      <IconItem position={[-0.5, 1.2, -0.3]} speed={1.3}>
        <group>
          <mesh castShadow>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial color="#FBBF24" emissive="#FBBF24" emissiveIntensity={0.3} />
          </mesh>
          <mesh position={[0, -0.16, 0]} castShadow>
            <cylinderGeometry args={[0.05, 0.06, 0.06]} />
            <meshStandardMaterial color="#94A3B8" />
          </mesh>
        </group>
      </IconItem>
    </group>
  );
};
