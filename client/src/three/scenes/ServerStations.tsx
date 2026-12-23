import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ServerRack({
  position,
  color,
  phase,
  boxGeo,
  edgesGeo,
}: {
  position: [number, number, number];
  color: string;
  phase: number;
  boxGeo: THREE.BoxGeometry;
  edgesGeo: THREE.EdgesGeometry;
}) {
  const ref = useRef<THREE.Group | null>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 0.9 + phase) * 0.16;
    ref.current.rotation.y = Math.sin(t * 0.35 + phase) * 0.22;
  });

  return (
    <group ref={ref} position={position}>
      {[0, 0.52, 1.04].map((offsetY, i) => (
        <group key={i} position={[0, offsetY - 0.52, 0]}>
          <mesh geometry={boxGeo}>
            <meshBasicMaterial color={color} transparent opacity={0.07} />
          </mesh>
          <lineSegments geometry={edgesGeo}>
            <lineBasicMaterial color={color} transparent opacity={0.36} />
          </lineSegments>
          <mesh position={[-0.55, 0, 0.46]}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color={color} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function ServerStations() {
  const geos = useMemo(() => {
    const box = new THREE.BoxGeometry(1.5, 0.34, 0.9);
    const edges = new THREE.EdgesGeometry(box);
    return { box, edges };
  }, []);

  useEffect(() => {
    return () => {
      geos.box.dispose();
      geos.edges.dispose();
    };
  }, [geos]);

  return (
    <group position={[0, 0, -38]}>
      <ServerRack position={[-3.9, 0.7, 0.6]} color="#2EE6FF" phase={0} boxGeo={geos.box} edgesGeo={geos.edges} />
      <ServerRack position={[3.8, -0.5, -1.2]} color="#FFB35C" phase={1.4} boxGeo={geos.box} edgesGeo={geos.edges} />
      <ServerRack position={[-2.9, -1.3, -2.8]} color="#2EE6FF" phase={2.8} boxGeo={geos.box} edgesGeo={geos.edges} />
      <ServerRack position={[3.1, 1.2, -3.5]} color="#FFB35C" phase={4.1} boxGeo={geos.box} edgesGeo={geos.edges} />
    </group>
  );
}
