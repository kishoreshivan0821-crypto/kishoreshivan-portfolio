import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { profile } from '../../data/portfolioData';
import { createSocialIconTexture } from './createTextures';

interface SocialSphereItemProps {
  kind: 'github' | 'linkedin';
  href: string;
  basePosition: [number, number, number];
  accentColor: string;
  phaseOffset: number;
  reducedMotion: boolean;
}

const SocialSphereItem = ({
  kind,
  href,
  basePosition,
  accentColor,
  phaseOffset,
  reducedMotion,
}: SocialSphereItemProps) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  const iconTexture = useMemo(() => createSocialIconTexture(kind), [kind]);

  useEffect(() => {
    return () => {
      iconTexture.dispose();
    };
  }, [iconTexture]);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        group.scale,
        { x: 0.2, y: 0.2, z: 0.2 },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.85,
          delay: 0.35 + phaseOffset * 0.12,
          ease: 'back.out(1.4)',
        }
      );
    }, group);

    return () => ctx.revert();
  }, [phaseOffset, reducedMotion]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const ring = ringRef.current;
    if (!group) {
      return;
    }

    if (reducedMotion) {
      group.position.set(...basePosition);
      group.scale.setScalar(hovered ? 1.12 : 1);
      return;
    }

    const t = state.clock.elapsedTime + phaseOffset * 2.1;
    const damp = Math.min(1, delta * 6);

    // Independent anti-gravity drift & subtle sway
    const targetX = basePosition[0] + Math.cos(t * 0.75) * 0.06;
    const targetY = basePosition[1] + Math.sin(t * 1.35) * 0.095;
    const targetZ = basePosition[2] + Math.sin(t * 0.6) * 0.04;

    group.position.x = THREE.MathUtils.lerp(group.position.x, targetX, damp);
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, damp);
    group.position.z = THREE.MathUtils.lerp(group.position.z, targetZ, damp);

    const targetScale = hovered ? 1.18 : 1;
    group.scale.x = THREE.MathUtils.lerp(group.scale.x, targetScale, damp);
    group.scale.y = THREE.MathUtils.lerp(group.scale.y, targetScale, damp);
    group.scale.z = THREE.MathUtils.lerp(group.scale.z, targetScale, damp);

    // Subtle rotation keeping front medallion easily legible
    group.rotation.y = Math.sin(t * 0.85) * 0.16;

    if (ring) {
      ring.rotation.z += delta * (hovered ? 1.2 : 0.45);
      ring.rotation.x = Math.PI * 0.35 + Math.sin(t * 0.9) * 0.15;
    }
  });

  const openProfile = () => {
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  return (
    <group
      ref={groupRef}
      position={basePosition}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        openProfile();
      }}
    >
      {/* Smoked Obsidian Glass Outer Sphere */}
      <mesh castShadow>
        <sphereGeometry args={[0.26, 32, 32]} />
        <meshPhysicalMaterial
          color="#18181D"
          transparent
          opacity={0.78}
          roughness={0.16}
          metalness={0.45}
          clearcoat={1}
          clearcoatRoughness={0.08}
          emissive={accentColor}
          emissiveIntensity={hovered ? 0.28 : 0.08}
        />
      </mesh>

      {/* Orbiting Champagne Gold Metallic Ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[0.33, 0.016, 14, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={hovered ? 0.52 : 0.2}
          metalness={0.82}
          roughness={0.22}
        />
      </mesh>

      {/* Recognizable Front-Facing Icon Medallion (positioned cleanly outside sphere front face) */}
      <mesh position={[0, 0, 0.275]} renderOrder={3}>
        <circleGeometry args={[0.21, 32]} />
        <meshBasicMaterial map={iconTexture} transparent toneMapped={false} />
      </mesh>
    </group>
  );
};

interface SocialSpheresProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

export const SocialSpheres = ({ isMobile, reducedMotion }: SocialSpheresProps) => {
  const githubPos: [number, number, number] = isMobile ? [-0.78, 1.02, 0.56] : [-0.96, 1.02, 0.62];
  const linkedinPos: [number, number, number] = isMobile ? [0.84, 0.9, 0.56] : [1.06, 0.92, 0.62];

  return (
    <group>
      <SocialSphereItem
        kind="github"
        href={profile.github}
        basePosition={githubPos}
        accentColor="#C9A66B"
        phaseOffset={0}
        reducedMotion={reducedMotion}
      />
      <SocialSphereItem
        kind="linkedin"
        href={profile.linkedin}
        basePosition={linkedinPos}
        accentColor="#D8C3A5"
        phaseOffset={1.2}
        reducedMotion={reducedMotion}
      />
    </group>
  );
};
