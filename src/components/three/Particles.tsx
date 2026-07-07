'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const Particles = ({ count = 200 }: { count?: number }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const positions = useRef<THREE.Vector3[]>([]);

  if (positions.current.length === 0) {
    for (let i = 0; i < count; i++) {
      positions.current.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20
        )
      );
    }
  }

  useFrame((state) => {
    if (!meshRef.current) return;
    const temp = new THREE.Object3D();
    positions.current.forEach((pos, i) => {
      temp.position.set(
        pos.x + Math.sin(state.clock.elapsedTime * 0.3 + i) * 0.5,
        pos.y + Math.cos(state.clock.elapsedTime * 0.2 + i) * 0.5,
        pos.z
      );
      temp.scale.setScalar(
        0.5 + Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.3
      );
      temp.updateMatrix();
      meshRef.current!.setMatrixAt(i, temp.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color="#2563EB" transparent opacity={0.4} />
    </instancedMesh>
  );
};
