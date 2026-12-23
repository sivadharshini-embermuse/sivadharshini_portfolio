import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { sampleTextPoints } from '../utils/sampleTextPoints';

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uAssembly;
  uniform float uDisperse;
  uniform float uPixelRatio;
  uniform vec3 uPointer;

  attribute vec3 aScatter;
  attribute vec3 aRandom;
  attribute float aColorMix;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    float stagger = aRandom.x * 0.34;
    float localAssemble = clamp((uAssembly - stagger) / 0.66, 0.0, 1.0);
    float eased = 1.0 - pow(1.0 - localAssemble, 3.0);

    vec3 basePos = mix(aScatter, position, eased);

    // Whisper-subtle living drift (keeps letterforms razor sharp)
    float breath = sin(uTime * 1.1 + aRandom.y * 6.2831) * 0.012;
    basePos.y += breath * eased;
    basePos.x += cos(uTime * 0.9 + aRandom.z * 6.2831) * 0.008 * eased;

    // Subtle micro-shimmer around pointer (never distorts or bends letterforms)
    vec2 toPoint = basePos.xy - uPointer.xy;
    float dist = length(toPoint);
    float influence = smoothstep(0.65, 0.0, dist) * eased * (1.0 - uDisperse);
    basePos.xy += normalize(toPoint + vec2(0.0001)) * influence * 0.045;
    basePos.z += influence * 0.14;

    // Disperse forward along Z when transitioning past hero
    float warp = pow(uDisperse, 1.35);
    basePos.z += warp * (4.0 + aRandom.x * 16.0);
    basePos.x += (aRandom.y - 0.5) * warp * 9.0;
    basePos.y += (aRandom.z - 0.5) * warp * 6.5;

    vec4 mvPosition = modelViewMatrix * vec4(basePos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Crisp, refined pinpoint particles so Space Grotesk reads effortlessly
    float size = mix(1.0, 1.78, aRandom.x);
    gl_PointSize = size * uPixelRatio * (10.2 / max(-mvPosition.z, 1.2));

    vColorMix = aColorMix;
    vAlpha = mix(0.28, 0.96, eased) * (1.0 - smoothstep(0.35, 1.0, uDisperse));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying float vColorMix;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float disc = smoothstep(0.5, 0.08, d);
    float core = smoothstep(0.28, 0.0, d);

    vec3 ice = vec3(0.94, 0.97, 1.0);
    vec3 electric = vec3(0.18, 0.90, 1.0);
    vec3 warm = vec3(1.0, 0.72, 0.36);

    vec3 color = vColorMix < 0.3
      ? ice
      : (vColorMix < 0.8 ? electric : warm);

    // Keep brightness calibrated so bloom adds a halo without washing out strokes
    vec3 finalColor = mix(color, vec3(1.0), core * 0.42) * 1.08;
    gl_FragColor = vec4(finalColor, disc * vAlpha);
  }
`;

interface HeroParticlesProps {
  name: string;
  scrollProgressRef: React.MutableRefObject<number>;
  launched: boolean;
}

export function HeroParticles({
  name,
  scrollProgressRef,
  launched,
}: HeroParticlesProps) {
  const { viewport, gl } = useThree();
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const pointerWorld = useRef(new THREE.Vector3(99, 99, 0));
  const pointerMovedRef = useRef(false);

  useEffect(() => {
    const onMove = () => {
      pointerMovedRef.current = true;
    };
    const onLeave = () => {
      pointerMovedRef.current = false;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Slightly smaller, refined scale with generous side margins (single line including initial J)
  const worldWidth = Math.min(8.9, Math.max(5.4, viewport.width * 0.62));

  const buffers = useMemo(() => {
    return sampleTextPoints(name, 9200, worldWidth);
  }, [name, worldWidth]);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(buffers.targets, 3));
    geo.setAttribute('aScatter', new THREE.BufferAttribute(buffers.scatters, 3));
    geo.setAttribute('aRandom', new THREE.BufferAttribute(buffers.randoms, 3));
    geo.setAttribute('aColorMix', new THREE.BufferAttribute(buffers.colorMix, 1));
    return geo;
  }, [buffers]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uAssembly: { value: 0 },
      uDisperse: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
    }),
    [gl]
  );

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    if (startTimeRef.current === null) {
      startTimeRef.current = state.clock.elapsedTime;
    }

    const elapsed = state.clock.elapsedTime - startTimeRef.current;
    mat.uniforms.uTime.value = state.clock.elapsedTime;

    const assemblyTarget = Math.min(1, elapsed / 1.5);
    mat.uniforms.uAssembly.value = THREE.MathUtils.lerp(
      mat.uniforms.uAssembly.value,
      assemblyTarget,
      Math.min(1, delta * 4.0)
    );

    const scrollDisperse = THREE.MathUtils.clamp((scrollProgressRef.current - 0.02) / 0.16, 0, 1);
    const launchBoost = launched ? Math.max(scrollDisperse, 0.22) : scrollDisperse;
    mat.uniforms.uDisperse.value = THREE.MathUtils.lerp(
      mat.uniforms.uDisperse.value,
      Math.min(1, launchBoost),
      Math.min(1, delta * 4.5)
    );

    if (pointerMovedRef.current) {
      const targetX = state.pointer.x * (viewport.width * 0.5);
      const targetY = state.pointer.y * (viewport.height * 0.5);
      pointerWorld.current.lerp(new THREE.Vector3(targetX, targetY, 0), 0.12);
    } else {
      pointerWorld.current.set(99, 99, 0);
    }
    mat.uniforms.uPointer.value.copy(pointerWorld.current);
  });

  return (
    <points geometry={geometry} frustumCulled={false} position={[0, 0, 0]}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
