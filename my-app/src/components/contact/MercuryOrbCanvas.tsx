import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const createContactLabelTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 512, 160);
    ctx.fillStyle = 'rgba(11, 11, 13, 0.90)';
    ctx.beginPath();
    ctx.roundRect(24, 24, 464, 112, 56);
    ctx.fill();

    const grad = ctx.createLinearGradient(24, 24, 488, 136);
    grad.addColorStop(0, '#D8C3A5');
    grad.addColorStop(1, '#C9A66B');
    ctx.lineWidth = 4;
    ctx.strokeStyle = grad;
    ctx.stroke();

    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 40px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('CONTACT ME', 256, 82);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
};

interface LiquidSphereProps {
  reducedMotion: boolean;
  onActivate: () => void;
}

const LiquidSphere = ({ reducedMotion, onActivate }: LiquidSphereProps) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const [hovered, setHovered] = useState(false);
  const labelTexture = useMemo(() => createContactLabelTexture(), []);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
      labelTexture.dispose();
    };
  }, [labelTexture]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    if (reducedMotion) {
      group.scale.setScalar(hovered ? 1.04 : 1);
      return;
    }

    const t = state.clock.elapsedTime;
    const damp = Math.min(1, delta * 5);
    const targetScale = hovered ? 1.07 : 1;

    group.position.y = Math.sin(t * 1.4) * 0.08;
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, state.pointer.x * 0.25, damp);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, -state.pointer.y * 0.16, damp);
    group.scale.x = THREE.MathUtils.lerp(group.scale.x, targetScale, damp);
    group.scale.y = THREE.MathUtils.lerp(group.scale.y, targetScale, damp);
    group.scale.z = THREE.MathUtils.lerp(group.scale.z, targetScale, damp);
  });

  return (
    <group
      ref={groupRef}
      onPointerOver={() => {
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={onActivate}
    >
      <mesh>
        <sphereGeometry args={[1.38, 64, 64]} />
        <MeshDistortMaterial
          color="#D8C3A5"
          metalness={0.96}
          roughness={0.08}
          distort={reducedMotion ? 0 : hovered ? 0.34 : 0.24}
          speed={reducedMotion ? 0 : hovered ? 2.4 : 1.5}
          envMapIntensity={1.55}
        />
      </mesh>

      <mesh position={[0, 0, 1.46]} renderOrder={2}>
        <planeGeometry args={[1.9, 0.59]} />
        <meshBasicMaterial map={labelTexture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};

interface MercuryOrbCanvasProps {
  inView: boolean;
  isOpen: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  onActivate: () => void;
  onWebGLFailure: () => void;
}

const MercuryOrbCanvas = ({
  inView,
  isOpen,
  isMobile,
  reducedMotion,
  onActivate,
  onWebGLFailure,
}: MercuryOrbCanvasProps) => {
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
    <div className="mercury-canvas-shell" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        frameloop={inView && !isOpen && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0, 0, 4.4], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          rendererRef.current = gl;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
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
        <ambientLight intensity={0.8} color="#F5F1E8" />
        <directionalLight position={[4, 5, 4]} intensity={1.7} color="#F5F1E8" />
        <pointLight position={[-3.2, 1.8, 3]} intensity={1.55} color="#C9A66B" distance={10} />
        <pointLight position={[3.2, -1.6, 3]} intensity={1.15} color="#D8C3A5" distance={10} />
        <pointLight position={[0, -2.5, 2]} intensity={0.85} color="#7A263A" distance={9} />

        {/* Procedural Studio Reflection Map (Zero external HDRI network calls) */}
        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#F5F1E8"
            position={[0, 4, 2]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[8, 4, 1]}
          />
          <Lightformer
            form="circle"
            intensity={2.0}
            color="#C9A66B"
            position={[-4, 1, 2]}
            scale={[4, 4, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.5}
            color="#D8C3A5"
            position={[4, -1, 2]}
            scale={[3.2, 3.2, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.15}
            color="#7A263A"
            position={[0, -3.5, 1.5]}
            scale={[3, 3, 1]}
          />
        </Environment>

        <LiquidSphere reducedMotion={reducedMotion} onActivate={onActivate} />
      </Canvas>
    </div>
  );
};

export default MercuryOrbCanvas;
