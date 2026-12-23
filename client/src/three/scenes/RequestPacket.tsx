import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function createJourneyCurve(): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, -2.05, 1.5),    // Clean low launch position below name
      new THREE.Vector3(2.4, 0.3, -14),    // Frontend floating panels
      new THREE.Vector3(-2.8, 0.6, -24),   // API Gateway endpoint bus
      new THREE.Vector3(2.2, -0.4, -38),   // Services server stations
      new THREE.Vector3(-1.4, 0.2, -52),   // Database record spine
      new THREE.Vector3(0, 0.0, -64),      // Response 200 OK beacon
    ],
    false,
    'catmullrom',
    0.5
  );
}

interface RequestPacketProps {
  scrollProgressRef: React.MutableRefObject<number>;
  launched: boolean;
}

export function RequestPacket({ scrollProgressRef, launched }: RequestPacketProps) {
  const coreRef = useRef<THREE.Mesh | null>(null);
  const haloRef = useRef<THREE.Mesh | null>(null);
  const smoothProgress = useRef(0);

  const curve = useMemo(() => createJourneyCurve(), []);

  const { lineGeo, lineMat, trailLine } = useMemo(() => {
    const pts = curve.getPoints(140);
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({
      color: '#2EE6FF',
      transparent: true,
      opacity: 0.16,
    });
    return { lineGeo: geo, lineMat: mat, trailLine: new THREE.Line(geo, mat) };
  }, [curve]);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      lineMat.dispose();
    };
  }, [lineGeo, lineMat]);

  useFrame((state, delta) => {
    const targetP = launched
      ? Math.max(0.06, scrollProgressRef.current)
      : Math.max(0.0, scrollProgressRef.current);

    smoothProgress.current = THREE.MathUtils.lerp(
      smoothProgress.current,
      THREE.MathUtils.clamp(targetP, 0, 0.995),
      Math.min(1, delta * 3.8)
    );

    const pos = curve.getPointAt(smoothProgress.current);

    if (coreRef.current) {
      coreRef.current.position.copy(pos);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 5.0) * 0.14;
      coreRef.current.scale.setScalar(launched || scrollProgressRef.current > 0.03 ? pulse : 0.72);
    }

    if (haloRef.current) {
      haloRef.current.position.copy(pos);
      const haloScale = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.22;
      haloRef.current.scale.setScalar(haloScale);
    }

    lineMat.opacity = 0.04 + smoothProgress.current * 0.16;
  });

  return (
    <group>
      <primitive object={trailLine} />
      <mesh ref={coreRef} position={[0, -2.05, 1.5]}>
        <sphereGeometry args={[0.075, 20, 20]} />
        <meshBasicMaterial color={[1.2, 3.0, 3.6]} toneMapped={false} />
      </mesh>
      <mesh ref={haloRef} position={[0, -2.05, 1.5]}>
        <sphereGeometry args={[0.19, 20, 20]} />
        <meshBasicMaterial
          color="#2EE6FF"
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
