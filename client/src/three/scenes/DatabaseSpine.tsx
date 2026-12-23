import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function DatabaseSpine() {
  const ref = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.14;
  });

  const rings = [-2.2, -1.1, 0, 1.1, 2.2];

  return (
    <group ref={ref} position={[0, 0, -52]}>
      {rings.map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.1 - idx * 0.08, 0.02, 10, 64]} />
          <meshBasicMaterial
            color={idx % 2 === 0 ? '#FFB35C' : '#2EE6FF'}
            transparent
            opacity={0.28}
          />
        </mesh>
      ))}
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 6.2, 8]} />
        <meshBasicMaterial color="#FFB35C" transparent opacity={0.22} />
      </mesh>
    </group>
  );
}
