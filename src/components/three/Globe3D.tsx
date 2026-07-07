'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import * as THREE from 'three';

export const Globe3D = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  // Generate latitude/longitude lines
  const latLines = [];
  const lonLines = [];

  for (let lat = -80; lat <= 80; lat += 30) {
    const points = [];
    const phi = (lat * Math.PI) / 180;
    for (let lon = 0; lon <= 360; lon += 10) {
      const theta = (lon * Math.PI) / 180;
      const r = 0.8;
      points.push(
        new THREE.Vector3(
          r * Math.cos(theta) * Math.cos(phi),
          r * Math.sin(phi),
          r * Math.sin(theta) * Math.cos(phi)
        )
      );
    }
    latLines.push(points);
  }

  for (let lon = 0; lon < 360; lon += 30) {
    const points = [];
    const theta = (lon * Math.PI) / 180;
    for (let lat = -80; lat <= 80; lat += 10) {
      const phi = (lat * Math.PI) / 180;
      const r = 0.8;
      points.push(
        new THREE.Vector3(
          r * Math.cos(theta) * Math.cos(phi),
          r * Math.sin(phi),
          r * Math.sin(theta) * Math.cos(phi)
        )
      );
    }
    lonLines.push(points);
  }

  return (
    <group ref={groupRef}>
      <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.2}>
        {/* Globe sphere */}
        <mesh castShadow>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial
            color="#2563EB"
            transparent
            opacity={0.2}
            wireframe={false}
          />
        </mesh>
        {/* Wireframe */}
        <mesh>
          <sphereGeometry args={[0.81, 24, 24]} />
          <meshBasicMaterial
            color="#3B82F6"
            wireframe
            transparent
            opacity={0.3}
          />
        </mesh>
        {/* Latitude lines */}
        {latLines.map((points, i) => (
          <Line
            key={`lat-${i}`}
            points={points}
            color="#3B82F6"
            lineWidth={1}
            transparent
            opacity={0.4}
          />
        ))}
        {/* Longitude lines */}
        {lonLines.map((points, i) => (
          <Line
            key={`lon-${i}`}
            points={points}
            color="#3B82F6"
            lineWidth={1}
            transparent
            opacity={0.4}
          />
        ))}
        {/* Stand */}
        <mesh position={[0, -1.1, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.08, 0.3]} />
          <meshStandardMaterial color="#94A3B8" />
        </mesh>
        <mesh position={[0, -1.3, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.05]} />
          <meshStandardMaterial color="#64748B" />
        </mesh>
      </Float>
    </group>
  );
};
