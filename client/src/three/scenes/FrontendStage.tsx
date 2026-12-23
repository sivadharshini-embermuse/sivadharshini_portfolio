import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function FrontendStage({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const mat1Ref = useRef<THREE.MeshBasicMaterial | null>(null);
  const mat2Ref = useRef<THREE.MeshBasicMaterial | null>(null);
  const line1Ref = useRef<THREE.LineBasicMaterial | null>(null);
  const line2Ref = useRef<THREE.LineBasicMaterial | null>(null);

  const geos = useMemo(() => {
    const p1 = new THREE.PlaneGeometry(4.4, 2.7);
    const e1 = new THREE.EdgesGeometry(p1);
    const p2 = new THREE.PlaneGeometry(3.8, 2.3);
    const e2 = new THREE.EdgesGeometry(p2);
    return { p1, e1, p2, e2 };
  }, []);

  useEffect(() => {
    return () => {
      geos.p1.dispose();
      geos.e1.dispose();
      geos.p2.dispose();
      geos.e2.dispose();
    };
  }, [geos]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = Math.sin(t * 0.18) * 0.08;
    groupRef.current.position.y = Math.sin(t * 0.35) * 0.18;

    const fade = THREE.MathUtils.smoothstep(scrollProgressRef.current, 0.06, 0.16);
    groupRef.current.visible = fade > 0.01;
    if (mat1Ref.current) mat1Ref.current.opacity = 0.045 * fade;
    if (mat2Ref.current) mat2Ref.current.opacity = 0.035 * fade;
    if (line1Ref.current) line1Ref.current.opacity = 0.22 * fade;
    if (line2Ref.current) line2Ref.current.opacity = 0.22 * fade;
  });

  return (
    <group ref={groupRef} position={[0, 0, -14.5]} visible={false}>
      <mesh position={[-3.4, 0.9, 0.8]} rotation={[0.08, 0.35, -0.04]} geometry={geos.p1}>
        <meshBasicMaterial
          ref={mat1Ref}
          color="#2EE6FF"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments
        position={[-3.4, 0.9, 0.8]}
        rotation={[0.08, 0.35, -0.04]}
        geometry={geos.e1}
      >
        <lineBasicMaterial ref={line1Ref} color="#2EE6FF" transparent opacity={0} />
      </lineSegments>

      <mesh position={[3.6, -0.6, -2.0]} rotation={[-0.06, -0.32, 0.03]} geometry={geos.p2}>
        <meshBasicMaterial
          ref={mat2Ref}
          color="#FFB35C"
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      <lineSegments
        position={[3.6, -0.6, -2.0]}
        rotation={[-0.06, -0.32, 0.03]}
        geometry={geos.e2}
      >
        <lineBasicMaterial ref={line2Ref} color="#FFB35C" transparent opacity={0} />
      </lineSegments>
    </group>
  );
}
