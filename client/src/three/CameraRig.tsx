import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export function CameraRig({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 9.6));
  const lookTarget = useRef(new THREE.Vector3(0, 0.1, 0));

  useFrame((state, delta) => {
    const p = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1);

    // Move camera gracefully deep along the Z tunnel as the user scrolls
    const z = THREE.MathUtils.lerp(9.6, -56.5, p);
    const swayX = Math.sin(p * Math.PI * 3.0) * 1.15;
    const swayY = Math.cos(p * Math.PI * 2.0) * 0.42;

    const px = state.pointer.x * 0.55;
    const py = state.pointer.y * 0.32;

    targetPos.current.set(swayX + px, swayY + py, z);
    lookTarget.current.set(swayX * 0.35, swayY * 0.25 + 0.08, z - 10.5);

    const damping = Math.min(1, delta * 3.2);
    camera.position.lerp(targetPos.current, damping);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
