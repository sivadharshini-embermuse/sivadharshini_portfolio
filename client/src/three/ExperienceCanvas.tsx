import { Bloom, EffectComposer } from '@react-three/postprocessing';
import { Canvas } from '@react-three/fiber';
import { useEffect, useState } from 'react';
import { CameraRig } from './CameraRig';
import { AmbientField } from './scenes/AmbientField';
import { DatabaseSpine } from './scenes/DatabaseSpine';
import { FrontendStage } from './scenes/FrontendStage';
import { GatewayNodes } from './scenes/GatewayNodes';
import { HeroParticles } from './scenes/HeroParticles';
import { RequestPacket } from './scenes/RequestPacket';
import { ResponseBeacon } from './scenes/ResponseBeacon';
import { ServerStations } from './scenes/ServerStations';

export interface ExperienceCanvasProps {
  displayName: string;
  scrollProgressRef: React.MutableRefObject<number>;
  launched: boolean;
  onContextLost: () => void;
}

export default function ExperienceCanvas({
  displayName,
  scrollProgressRef,
  launched,
  onContextLost,
}: ExperienceCanvasProps) {
  const [fontsReady, setFontsReady] = useState(false);

  useEffect(() => {
    let active = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 9.6], fov: 46, near: 0.1, far: 140 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (event) => {
            event.preventDefault();
            onContextLost();
          });
        }}
      >
        <color attach="background" args={['#06070A']} />
        <fog attach="fog" args={['#06070A', 12, 32]} />
        <ambientLight intensity={0.35} />
        <pointLight position={[6, 5, 10]} intensity={18} color="#2EE6FF" distance={28} />
        <pointLight position={[-6, -4, -36]} intensity={14} color="#FFB35C" distance={34} />

        <CameraRig scrollProgressRef={scrollProgressRef} />
        <AmbientField count={880} />
        <HeroParticles
          key={fontsReady ? `loaded-${displayName}` : `initial-${displayName}`}
          name={displayName}
          scrollProgressRef={scrollProgressRef}
          launched={launched}
        />
        <FrontendStage scrollProgressRef={scrollProgressRef} />
        <GatewayNodes />
        <ServerStations />
        <DatabaseSpine />
        <ResponseBeacon />
        <RequestPacket scrollProgressRef={scrollProgressRef} launched={launched} />

        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.85}
            intensity={0.46}
            radius={0.62}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
