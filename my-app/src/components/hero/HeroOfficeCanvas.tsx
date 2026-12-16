import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { OfficeEnvironment } from './OfficeEnvironment';
import { AvatarShowcase } from './AvatarShowcase';
import { SocialSpheres } from './SocialSpheres';

const CameraRig = ({
  isMobile,
  reducedMotion,
  scrollProgressRef,
}: {
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
}) => {
  const baseZ = isMobile ? 5.25 : 4.85;

  useFrame((state, delta) => {
    if (reducedMotion) {
      state.camera.position.set(0.06, 0.88, baseZ);
      state.camera.lookAt(0, 0.1, 0);
      return;
    }

    const damp = Math.min(1, delta * 3.5);
    const scrollOffset = scrollProgressRef.current;

    const targetX = 0.06 + state.pointer.x * 0.16;
    const targetY = 0.88 + state.pointer.y * 0.1 - scrollOffset * 0.24;
    const targetZ = baseZ + scrollOffset * 0.35;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, damp);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, damp);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, damp);
    state.camera.lookAt(0, 0.1 - scrollOffset * 0.12, 0);
  });

  return null;
};

interface HeroOfficeCanvasProps {
  inView: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  onWebGLFailure: () => void;
}

const HeroOfficeCanvas = ({
  inView,
  isMobile,
  reducedMotion,
  scrollProgressRef,
  onWebGLFailure,
}: HeroOfficeCanvasProps) => {
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      if (rendererRef.current) {
        rendererRef.current.dispose();
        rendererRef.current = null;
      }
    };
  }, []);

  return (
    <div className="hero-canvas-shell" aria-label="Interactive 3D developer workspace">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        shadows={!isMobile}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0.06, 0.88, isMobile ? 5.25 : 4.85], fov: isMobile ? 42 : 36 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          rendererRef.current = gl;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;

          const canvas = gl.domElement;
          const handleContextLost = (event: Event) => {
            event.preventDefault();
            onWebGLFailure();
          };
          canvas.addEventListener('webglcontextlost', handleContextLost);
          cleanupRef.current = () => {
            canvas.removeEventListener('webglcontextlost', handleContextLost);
          };
        }}
      >
        <CameraRig
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
        />

        {/* Layered Obsidian + Champagne Gold Studio Lighting */}
        <ambientLight intensity={0.85} color="#F5F1E8" />
        <directionalLight
          position={[3.4, 5.2, 4.2]}
          intensity={1.55}
          castShadow={!isMobile}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          color="#F5F1E8"
        />
        <pointLight position={[-3.0, 2.2, 2.4]} intensity={1.45} color="#C9A66B" distance={10} />
        <pointLight position={[3.0, 1.7, 2.0]} intensity={1.05} color="#D8C3A5" distance={9} />
        <pointLight position={[0.4, 0.5, -1.6]} intensity={0.75} color="#7A263A" distance={8} />

        <OfficeEnvironment isMobile={isMobile} reducedMotion={reducedMotion} />
        <AvatarShowcase reducedMotion={reducedMotion} />
        <SocialSpheres isMobile={isMobile} reducedMotion={reducedMotion} />

        {!isMobile ? (
          <ContactShadows
            position={[0, -1.26, 0]}
            opacity={0.52}
            scale={6.8}
            blur={2.4}
            far={3.4}
            color="#050507"
          />
        ) : null}
      </Canvas>
    </div>
  );
};

export default HeroOfficeCanvas;
