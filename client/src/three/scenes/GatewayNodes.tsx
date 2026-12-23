import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function GatewayNodes() {
  const ringRef = useRef<THREE.Group | null>(null);

  const busPositions = useMemo(
    () => [
      [-3.8, 1.5, 0],
      [-2.1, 0.5, -1.2],
      [-3.4, -1.2, -0.4],
      [2.6, 1.3, -0.8],
      [3.9, -0.5, 0.2],
      [1.8, -1.7, -1.5],
    ] as Array<[number, number, number]>,
    []
  );

  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.elapsedTime * 0.08;
  });

  return (
    <group position={[0, 0, -24]}>
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[3.4, 0.018, 12, 84]} />
          <meshBasicMaterial color="#2EE6FF" transparent opacity={0.28} />
        </mesh>
        <mesh rotation={[0.45, 0.2, 0]}>
          <torusGeometry args={[2.5, 0.012, 12, 64]} />
          <meshBasicMaterial color="#FFB35C" transparent opacity={0.18} />
        </mesh>
      </group>

      {busPositions.map((pos, idx) => (
        <mesh key={idx} position={pos}>
          <octahedronGeometry args={[0.16, 0]} />
          <meshBasicMaterial
            color={idx % 3 === 0 ? '#FFB35C' : '#2EE6FF'}
            transparent
            opacity={0.78}
          />
        </mesh>
      ))}
    </group>
  );
}
