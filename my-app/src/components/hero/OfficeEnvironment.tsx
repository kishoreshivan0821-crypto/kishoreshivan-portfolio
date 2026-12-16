import { useEffect, useMemo } from 'react';
import { Float, RoundedBox } from '@react-three/drei';
import { createMonitorScreenTexture, createTechnologyPanelTexture } from './createTextures';

interface OfficeEnvironmentProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

export const OfficeEnvironment = ({ isMobile, reducedMotion }: OfficeEnvironmentProps) => {
  const screenTexture = useMemo(() => createMonitorScreenTexture(), []);
  const technologyPanels = useMemo(
    () =>
      ['React', 'Node.js', 'Express.js', 'MongoDB'].map((label) => ({
        label,
        texture: createTechnologyPanelTexture(label),
      })),
    []
  );

  useEffect(() => {
    return () => {
      screenTexture.dispose();
      technologyPanels.forEach(({ texture }) => texture.dispose());
    };
  }, [screenTexture, technologyPanels]);

  const floatSpeed = reducedMotion ? 0 : 1.15;
  const floatIntensity = reducedMotion ? 0 : 0.25;
  const panelPositions: [number, number, number][] = isMobile
    ? [
        [-1.22, 1.68, 0.42],
        [1.24, 1.52, 0.42],
      ]
    : [
        [-1.34, 1.72, 0.42],
        [1.42, 1.58, 0.42],
        [-1.37, 1.06, 0.44],
        [1.42, 0.94, 0.44],
      ];

  return (
    <group position={[0, -0.35, 0]}>
      {/* Studio Ground Stage Disc */}
      <mesh position={[0, -0.92, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[3.4, 48]} />
        <meshStandardMaterial color="#0E0E12" roughness={0.78} metalness={0.18} />
      </mesh>
      <mesh position={[0, -0.915, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.15, 2.2, 64]} />
        <meshBasicMaterial color="#C9A66B" transparent opacity={0.32} />
      </mesh>

      {technologyPanels.slice(0, isMobile ? 2 : 4).map(({ label, texture }, index) => (
        <Float
          key={label}
          speed={reducedMotion ? 0 : 0.72 + index * 0.08}
          rotationIntensity={reducedMotion ? 0 : 0.08}
          floatIntensity={reducedMotion ? 0 : 0.12}
        >
          <group
            position={panelPositions[index]}
            rotation={[0.02, index % 2 === 0 ? 0.08 : -0.08, index % 2 === 0 ? -0.025 : 0.025]}
          >
            <RoundedBox args={[0.92, 0.35, 0.045]} radius={0.035} castShadow={!isMobile}>
              <meshPhysicalMaterial
                color="#17161A"
                transparent
                opacity={0.74}
                roughness={0.16}
                metalness={0.36}
                clearcoat={0.85}
                clearcoatRoughness={0.12}
              />
            </RoundedBox>
            <mesh position={[0, 0, 0.026]}>
              <planeGeometry args={[0.9, 0.34]} />
              <meshBasicMaterial map={texture} transparent toneMapped={false} />
            </mesh>
          </group>
        </Float>
      ))}

      {/* Architectural Smoked Glass Panels (Background Depth) */}
      <group position={[-0.75, 0.55, -1.18]} rotation={[0, 0.14, 0]}>
        <mesh>
          <boxGeometry args={[1.65, 2.25, 0.04]} />
          <meshPhysicalMaterial
            color="#18181D"
            transparent
            opacity={0.46}
            roughness={0.18}
            metalness={0.22}
            reflectivity={0.75}
          />
        </mesh>
        <mesh position={[0, 1.13, 0]}>
          <boxGeometry args={[1.66, 0.025, 0.05]} />
          <meshStandardMaterial color="#C9A66B" emissive="#C9A66B" emissiveIntensity={0.38} metalness={0.75} roughness={0.25} />
        </mesh>
      </group>

      <group position={[0.92, 0.48, -1.35]} rotation={[0, -0.18, 0]}>
        <mesh>
          <boxGeometry args={[1.45, 2.05, 0.04]} />
          <meshPhysicalMaterial
            color="#16161B"
            transparent
            opacity={0.44}
            roughness={0.2}
            metalness={0.2}
          />
        </mesh>
        <mesh position={[0, 1.03, 0]}>
          <boxGeometry args={[1.46, 0.025, 0.05]} />
          <meshStandardMaterial color="#D8C3A5" emissive="#D8C3A5" emissiveIntensity={0.28} metalness={0.7} roughness={0.25} />
        </mesh>
      </group>

      {/* Ergonomic Studio Chair behind desk */}
      <group position={[0.38, -0.32, -0.52]} rotation={[0, -0.18, 0]}>
        <RoundedBox args={[0.92, 0.92, 0.08]} radius={0.04} position={[0, 0.36, -0.16]} castShadow>
          <meshStandardMaterial color="#18181C" roughness={0.55} metalness={0.18} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.05, 0.36]} radius={0.02} position={[-0.48, 0.16, 0.08]} castShadow>
          <meshStandardMaterial color="#27272A" roughness={0.4} metalness={0.35} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.05, 0.36]} radius={0.02} position={[0.48, 0.16, 0.08]} castShadow>
          <meshStandardMaterial color="#27272A" roughness={0.4} metalness={0.35} />
        </RoundedBox>
        <mesh position={[-0.48, 0.02, 0.02]}>
          <boxGeometry args={[0.045, 0.24, 0.045]} />
          <meshStandardMaterial color="#A8A29E" roughness={0.28} metalness={0.78} />
        </mesh>
        <mesh position={[0.48, 0.02, 0.02]}>
          <boxGeometry args={[0.045, 0.24, 0.045]} />
          <meshStandardMaterial color="#A8A29E" roughness={0.28} metalness={0.78} />
        </mesh>
        <RoundedBox args={[0.46, 0.22, 0.07]} radius={0.03} position={[0, 0.92, -0.16]} castShadow>
          <meshStandardMaterial color="#27272A" roughness={0.5} metalness={0.22} />
        </RoundedBox>
        <RoundedBox args={[0.78, 0.1, 0.64]} radius={0.04} position={[0, -0.1, 0.14]} castShadow>
          <meshStandardMaterial color="#141418" roughness={0.6} metalness={0.12} />
        </RoundedBox>
        <mesh position={[0, -0.34, 0.12]}>
          <cylinderGeometry args={[0.045, 0.055, 0.44, 16]} />
          <meshStandardMaterial color="#A8A29E" roughness={0.25} metalness={0.85} />
        </mesh>
        <mesh position={[0, -0.56, 0.12]}>
          <cylinderGeometry args={[0.38, 0.42, 0.04, 24]} />
          <meshStandardMaterial color="#D8C3A5" roughness={0.32} metalness={0.72} />
        </mesh>
      </group>

      {/* Modern Architectural Computer Desk */}
      <group position={[0, -0.26, 0.26]}>
        <RoundedBox args={[2.75, 0.08, 1.08]} radius={0.03} castShadow receiveShadow>
          <meshStandardMaterial color="#141418" roughness={0.32} metalness={0.3} />
        </RoundedBox>
        {/* Subtle Champagne Gold under-desk architectural accent strip */}
        <mesh position={[0, -0.045, 0.51]}>
          <boxGeometry args={[2.55, 0.016, 0.02]} />
          <meshStandardMaterial color="#C9A66B" emissive="#C9A66B" emissiveIntensity={0.45} metalness={0.75} roughness={0.25} />
        </mesh>
        {/* Brushed Pewter-Gold Legs */}
        <RoundedBox args={[0.08, 0.64, 0.88]} radius={0.02} position={[-1.2, -0.35, 0]} castShadow>
          <meshStandardMaterial color="#27272A" roughness={0.35} metalness={0.65} />
        </RoundedBox>
        <RoundedBox args={[0.08, 0.64, 0.88]} radius={0.02} position={[1.2, -0.35, 0]} castShadow>
          <meshStandardMaterial color="#27272A" roughness={0.35} metalness={0.65} />
        </RoundedBox>

        {/* Desk Mat */}
        <mesh position={[-0.12, 0.043, 0.14]} receiveShadow>
          <boxGeometry args={[1.38, 0.008, 0.52]} />
          <meshStandardMaterial color="#0B0B0D" roughness={0.82} />
        </mesh>

        {/* Wireless Mechanical Keyboard */}
        <RoundedBox args={[0.56, 0.022, 0.2]} radius={0.008} position={[-0.24, 0.058, 0.18]} castShadow>
          <meshStandardMaterial color="#1C1917" roughness={0.4} metalness={0.25} />
        </RoundedBox>
        {/* Glass Trackpad / Mouse */}
        <RoundedBox args={[0.14, 0.018, 0.18]} radius={0.01} position={[0.18, 0.055, 0.18]} castShadow>
          <meshStandardMaterial color="#A8A29E" roughness={0.22} metalness={0.65} />
        </RoundedBox>

        {/* Architectural Notebook + Ceramic Studio Mug */}
        <RoundedBox args={[0.28, 0.022, 0.36]} radius={0.006} position={[0.88, 0.055, 0.16]} rotation={[0, -0.15, 0]} castShadow>
          <meshStandardMaterial color="#C9A66B" roughness={0.42} metalness={0.35} />
        </RoundedBox>
        <mesh position={[1.06, 0.11, -0.06]} castShadow>
          <cylinderGeometry args={[0.065, 0.058, 0.14, 24]} />
          <meshStandardMaterial color="#F5F1E8" roughness={0.28} metalness={0.08} />
        </mesh>
      </group>

      {/* Ultrawide Developer Monitor on Desk */}
      <group position={[-0.74, 0.2, 0.04]} rotation={[0, 0.3, 0]}>
        <RoundedBox args={[0.36, 0.02, 0.24]} radius={0.008} position={[0, -0.41, -0.02]} castShadow>
          <meshStandardMaterial color="#A8A29E" roughness={0.25} metalness={0.8} />
        </RoundedBox>
        <mesh position={[0, -0.22, -0.06]}>
          <boxGeometry args={[0.06, 0.38, 0.04]} />
          <meshStandardMaterial color="#78716C" roughness={0.28} metalness={0.8} />
        </mesh>
        <RoundedBox args={[1.38, 0.8, 0.045]} radius={0.02} castShadow>
          <meshStandardMaterial color="#0B0B0D" roughness={0.35} metalness={0.45} />
        </RoundedBox>
        <mesh position={[0, 0, 0.025]}>
          <planeGeometry args={[1.3, 0.72]} />
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#F5F1E8"
            emissiveIntensity={0.38}
            roughness={0.2}
          />
        </mesh>
      </group>

      {/* Subtle Floating Geometric Objects (Champagne Gold & Warm Beige metallic accents) */}
      <Float speed={floatSpeed} rotationIntensity={reducedMotion ? 0 : 0.4} floatIntensity={floatIntensity}>
        <mesh position={[-0.36, 1.32, -0.82]} castShadow={!isMobile}>
          <icosahedronGeometry args={[0.16, 0]} />
          <meshPhysicalMaterial
            color="#C9A66B"
            emissive="#C9A66B"
            emissiveIntensity={0.14}
            roughness={0.22}
            metalness={0.82}
            clearcoat={0.85}
          />
        </mesh>
      </Float>

      {!isMobile ? (
        <>
          <Float speed={floatSpeed * 0.9} rotationIntensity={reducedMotion ? 0 : 0.45} floatIntensity={floatIntensity}>
            <mesh position={[1.22, 0.08, -0.68]} rotation={[0.4, 0.6, 0.2]}>
              <torusGeometry args={[0.15, 0.042, 16, 40]} />
              <meshPhysicalMaterial
                color="#D8C3A5"
                emissive="#C9A66B"
                emissiveIntensity={0.1}
                roughness={0.24}
                metalness={0.78}
                clearcoat={0.8}
              />
            </mesh>
          </Float>

          <Float speed={floatSpeed * 0.75} rotationIntensity={reducedMotion ? 0 : 0.35} floatIntensity={floatIntensity}>
            <mesh position={[0.22, 1.48, -1.02]} rotation={[0.35, 0.5, 0.1]}>
              <octahedronGeometry args={[0.13, 0]} />
              <meshPhysicalMaterial
                color="#C9A66B"
                transparent
                opacity={0.72}
                roughness={0.18}
                metalness={0.7}
              />
            </mesh>
          </Float>
        </>
      ) : null}
    </group>
  );
};
