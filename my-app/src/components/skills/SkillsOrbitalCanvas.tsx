import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Html, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { skills } from '../../data/portfolioData';

export interface SkillNode {
  name: string;
  category: string;
  accent: string;
  position: [number, number, number];
  phase: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: '#C9A66B',
  Backend: '#D8C3A5',
  Database: '#C9A66B',
  Tools: '#A8A29E',
};

const createSkillsBannerTexture = (): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.clearRect(0, 0, 512, 160);
    ctx.fillStyle = 'rgba(11, 11, 13, 0.90)';
    ctx.beginPath();
    ctx.roundRect(16, 18, 480, 124, 62);
    ctx.fill();

    ctx.lineWidth = 4;
    const strokeGrad = ctx.createLinearGradient(16, 18, 496, 142);
    strokeGrad.addColorStop(0, '#D8C3A5');
    strokeGrad.addColorStop(1, '#C9A66B');
    ctx.strokeStyle = strokeGrad;
    ctx.stroke();

    ctx.fillStyle = '#F5F1E8';
    ctx.font = '700 54px "Space Grotesk", "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SKILLS', 256, 82);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
};

const buildSkillNodes = (): SkillNode[] => {
  const flat: Array<{ name: string; category: string }> = [];
  skills.forEach((group) => {
    group.items.forEach((item) => {
      flat.push({ name: item, category: group.title });
    });
  });

  // Two well-separated front-facing orbital arcs (6 upper, 6 lower) so capsule labels never collide
  const perTier = Math.ceil(flat.length / 2);
  return flat.map((entry, index) => {
    const tier = index < perTier ? 0 : 1;
    const tierIdx = tier === 0 ? index : index - perTier;
    const spread = Math.PI * 0.94;
    const theta = -spread / 2 + (tierIdx / Math.max(1, perTier - 1)) * spread;

    const radiusX = tier === 0 ? 2.95 : 2.75;
    const radiusZ = 1.05;
    const x = Math.sin(theta) * radiusX;
    const z = Math.cos(theta) * radiusZ - 0.55;
    const y = (tier === 0 ? 1.24 : -1.24) + (tierIdx % 2 === 0 ? 0.12 : -0.12);

    return {
      name: entry.name,
      category: entry.category,
      accent: CATEGORY_COLORS[entry.category] || '#C9A66B',
      position: [Number(x.toFixed(2)), Number(y.toFixed(2)), Number(z.toFixed(2))],
      phase: index * 0.55,
    };
  });
};

interface CentralCrystalProps {
  reducedMotion: boolean;
}

const CentralCrystal = ({ reducedMotion }: CentralCrystalProps) => {
  const knotRef = useRef<THREE.Mesh | null>(null);
  const coreRef = useRef<THREE.Mesh | null>(null);
  const bannerTexture = useMemo(() => createSkillsBannerTexture(), []);

  useEffect(() => {
    return () => {
      bannerTexture.dispose();
    };
  }, [bannerTexture]);

  useFrame((_, delta) => {
    if (reducedMotion) {
      return;
    }
    if (knotRef.current) {
      knotRef.current.rotation.y += delta * 0.28;
      knotRef.current.rotation.x += delta * 0.1;
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.36;
    }
  });

  return (
    <group>
      {/* Outer Twisted Obsidian Glass Torus */}
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.88, 0.22, 128, 24, 2, 3]} />
        <meshPhysicalMaterial
          color="#1C1B20"
          transparent
          opacity={0.8}
          roughness={0.12}
          metalness={0.45}
          clearcoat={1}
          clearcoatRoughness={0.08}
          ior={1.45}
          reflectivity={0.9}
        />
      </mesh>

      {/* Inner Champagne Gold Prism Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.56, 0]} />
        <meshPhysicalMaterial
          color="#C9A66B"
          emissive="#D8C3A5"
          emissiveIntensity={0.14}
          roughness={0.18}
          metalness={0.82}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Crisp SKILLS label medallion */}
      <mesh position={[0, 0, 1.15]}>
        <planeGeometry args={[1.38, 0.43]} />
        <meshBasicMaterial map={bannerTexture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};

interface SkillCapsuleProps {
  node: SkillNode;
  isActive: boolean;
  isDimmed: boolean;
  reducedMotion: boolean;
  onHover: (name: string | null) => void;
  onSelect: (name: string) => void;
}

const SkillCapsule = ({
  node,
  isActive,
  isDimmed,
  reducedMotion,
  onHover,
  onSelect,
}: SkillCapsuleProps) => {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }
    if (reducedMotion) {
      group.position.set(...node.position);
      group.scale.setScalar(isActive ? 1.14 : 1);
      return;
    }

    const t = state.clock.elapsedTime + node.phase;
    const damp = Math.min(1, delta * 6);

    // Gentle non-overlapping orbital sway keeping every skill label legible
    const swayAngle = Math.sin(state.clock.elapsedTime * 0.32) * 0.22;
    const cos = Math.cos(swayAngle);
    const sin = Math.sin(swayAngle);

    const rotX = node.position[0] * cos - node.position[2] * sin;
    const rotZ = node.position[0] * sin + node.position[2] * cos;
    const bobY = node.position[1] + Math.sin(t * 1.1) * 0.065;

    group.position.x = THREE.MathUtils.lerp(group.position.x, rotX, damp);
    group.position.y = THREE.MathUtils.lerp(group.position.y, bobY, damp);
    group.position.z = THREE.MathUtils.lerp(group.position.z, rotZ, damp);

    const targetScale = isActive ? 1.18 : isDimmed ? 0.92 : 1;
    group.scale.x = THREE.MathUtils.lerp(group.scale.x, targetScale, damp);
    group.scale.y = THREE.MathUtils.lerp(group.scale.y, targetScale, damp);
    group.scale.z = THREE.MathUtils.lerp(group.scale.z, targetScale, damp);
  });

  return (
    <group
      ref={groupRef}
      position={node.position}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(node.name);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onHover(null);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.name);
      }}
    >
      <Float speed={reducedMotion ? 0 : 1.3} floatIntensity={reducedMotion ? 0 : 0.12} rotationIntensity={0}>
        <RoundedBox args={[1.18, 0.42, 0.24]} radius={0.14}>
          <meshPhysicalMaterial
            color={isActive ? '#C9A66B' : '#141418'}
            transparent
            opacity={isDimmed ? 0.36 : 0.88}
            roughness={0.18}
            metalness={isActive ? 0.65 : 0.35}
            clearcoat={1}
            emissive={isActive ? '#7A263A' : node.accent}
            emissiveIntensity={isActive ? 0.35 : 0.06}
          />
        </RoundedBox>
        <Html center distanceFactor={7.1} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
          <span
            className="skills-3d-capsule-label"
            style={{
              opacity: isDimmed ? 0.42 : 1,
              color: isActive ? '#0B0B0D' : '#F5F1E8',
            }}
          >
            {node.name}
          </span>
        </Html>
      </Float>
    </group>
  );
};

interface SkillsOrbitalCanvasProps {
  inView: boolean;
  isMobile: boolean;
  reducedMotion: boolean;
  selectedSkill: string;
  hoveredSkill: string | null;
  onHoverSkill: (name: string | null) => void;
  onSelectSkill: (name: string) => void;
  onCanvasReady: () => void;
  onWebGLFailure: () => void;
}

const SkillsOrbitalCanvas = ({
  inView,
  isMobile,
  reducedMotion,
  selectedSkill,
  hoveredSkill,
  onHoverSkill,
  onSelectSkill,
  onCanvasReady,
  onWebGLFailure,
}: SkillsOrbitalCanvasProps) => {
  const nodes = useMemo(() => buildSkillNodes(), []);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
      cleanupRef.current?.();
    };
  }, []);

  const activeName = hoveredSkill ?? selectedSkill;

  return (
    <div
      className="skills-canvas-shell"
      data-suspended={isMobile ? 'true' : 'false'}
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        frameloop={inView && !isMobile && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0, 0.2, 6.85], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          onCanvasReady();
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
        <ambientLight intensity={0.95} color="#F5F1E8" />
        <directionalLight position={[4, 5, 5]} intensity={1.55} color="#F5F1E8" />
        <pointLight position={[-3.5, 2, 3]} intensity={1.45} color="#C9A66B" distance={11} />
        <pointLight position={[3.5, -1.8, 3]} intensity={1.1} color="#D8C3A5" distance={10} />
        <pointLight position={[0, -2.4, -1.5]} intensity={0.75} color="#7A263A" distance={9} />

        <CentralCrystal reducedMotion={reducedMotion} />

        {nodes.map((node) => (
          <SkillCapsule
            key={node.name}
            node={node}
            isActive={activeName === node.name}
            isDimmed={Boolean(hoveredSkill && hoveredSkill !== node.name)}
            reducedMotion={reducedMotion}
            onHover={onHoverSkill}
            onSelect={onSelectSkill}
          />
        ))}
      </Canvas>
    </div>
  );
};

export default SkillsOrbitalCanvas;
