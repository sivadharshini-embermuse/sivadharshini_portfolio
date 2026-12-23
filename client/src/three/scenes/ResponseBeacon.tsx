import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ResponseBeacon() {
  const outerRef = useRef<THREE.Mesh | null>(null);
  const innerRef = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      const s = 1 + Math.sin(t * 1.4) * 0.08;
      outerRef.current.scale.setScalar(s);
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * 0.25;
    }
  });

  return (
    <group position={[0, 0, -64]}>
      <mesh ref={outerRef}>
        <torusGeometry args={[3.2, 0.03, 14, 96]} />
        <meshBasicMaterial color="#2EE6FF" transparent opacity={0.35} />
      </mesh>
      <mesh ref={innerRef}>
        <torusGeometry args={[2.15, 0.02, 12, 72]} />
        <meshBasicMaterial color="#FFB35C" transparent opacity={0.32} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.24, 24, 24]} />
        <meshBasicMaterial color={[1.6, 3.8, 4.6]} toneMapped={false} />
      </mesh>
    </group>
  );
}
