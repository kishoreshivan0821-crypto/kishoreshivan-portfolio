import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { HERO_AVATAR_CONFIG } from '../../config/avatarAsset';
import { loadCutoutAvatarTexture } from './createTextures';

interface AvatarShowcaseProps {
  reducedMotion: boolean;
}

export const AvatarShowcase = ({ reducedMotion }: AvatarShowcaseProps) => {
  const groupRef = useRef<THREE.Group | null>(null);
  const avatarMeshRef = useRef<THREE.Mesh | null>(null);
  const haloRef = useRef<THREE.Mesh | null>(null);
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);
  const hoveredRef = useRef(false);
  const clickPulseRef = useRef(0);

  useEffect(() => {
    let activeTexture: THREE.CanvasTexture | null = null;
    const cancel = loadCutoutAvatarTexture(HERO_AVATAR_CONFIG.src, (loaded) => {
      activeTexture = loaded;
      setTexture(loaded);
    });

    return () => {
      cancel();
      if (activeTexture) {
        activeTexture.dispose();
      }
    };
  }, []);

  useEffect(() => {
    const group = groupRef.current;
    if (!group || reducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        group.position,
        { x: 0.92, y: 0.16, z: -0.08 },
        {
          x: 0.36,
          y: 0.24,
          z: -0.08,
          duration: 1.05,
          ease: 'power3.out',
          delay: 0.18,
        }
      );

      gsap.fromTo(
        group.scale,
        { x: 0.9, y: 0.9, z: 0.9 },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.05,
          ease: 'power3.out',
          delay: 0.18,
        }
      );
    }, group);

    return () => ctx.revert();
  }, [reducedMotion]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    const avatarMesh = avatarMeshRef.current;
    const halo = haloRef.current;
    if (!group || !avatarMesh) {
      return;
    }

    if (reducedMotion) {
      group.position.set(0.36, 0.24, -0.08);
      group.rotation.set(0, -0.08, 0);
      avatarMesh.scale.set(1, 1, 1);
      return;
    }

    const t = state.clock.elapsedTime;
    const damp = Math.min(1, delta * 5.5);

    // Subtle natural breathing & idle sway
    const breathingScaleY = 1 + Math.sin(t * 1.9) * 0.006;
    const breathingScaleX = 1 - Math.sin(t * 1.9) * 0.0025;
    const hoverBoost = hoveredRef.current ? 1.032 : 1;

    clickPulseRef.current = THREE.MathUtils.lerp(clickPulseRef.current, 0, Math.min(1, delta * 4));
    const pulse = 1 + clickPulseRef.current * 0.04;

    avatarMesh.scale.set(
      THREE.MathUtils.lerp(avatarMesh.scale.x, breathingScaleX * hoverBoost * pulse, damp),
      THREE.MathUtils.lerp(avatarMesh.scale.y, breathingScaleY * hoverBoost * pulse, damp),
      1
    );

    const targetY = 0.24 + Math.sin(t * 1.35) * 0.025 + (hoveredRef.current ? 0.025 : 0);
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetY, damp);

    // Gentle mouse-responsive parallax & subtle head/upper-body sway
    const targetRotY = -0.08 + state.pointer.x * 0.12 + Math.sin(t * 0.85) * 0.025;
    const targetRotX = -state.pointer.y * 0.06;
    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, damp);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, damp);

    if (halo) {
      halo.rotation.z = Math.sin(t * 0.5) * 0.08;
    }
  });

  if (!texture) {
    return null;
  }

  return (
    <group
      ref={groupRef}
      position={[0.36, 0.24, -0.08]}
      rotation={[0, -0.08, 0]}
      onPointerOver={() => {
        hoveredRef.current = true;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        hoveredRef.current = false;
        document.body.style.cursor = 'auto';
      }}
      onClick={() => {
        clickPulseRef.current = 1;
      }}
    >
      {/* Subtle champagne gold glass aura ring framing the avatar */}
      <mesh ref={haloRef} position={[0, 0.14, -0.16]}>
        <ringGeometry args={[0.88, 0.93, 64]} />
        <meshBasicMaterial color="#C9A66B" transparent opacity={0.42} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.14, -0.14]}>
        <ringGeometry args={[0.95, 0.968, 64]} />
        <meshBasicMaterial color="#D8C3A5" transparent opacity={0.24} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.14, -0.18]}>
        <circleGeometry args={[0.88, 64]} />
        <meshPhysicalMaterial
          color="#141418"
          transparent
          opacity={0.48}
          roughness={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Layered 2.5D Stylized Personal Avatar Cutout Plane */}
      <mesh ref={avatarMeshRef} position={[0, 0.04, 0]}>
        <planeGeometry args={[1.78, 1.78]} />
        <meshBasicMaterial
          map={texture}
          transparent
          alphaTest={0.04}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
};
