import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// Stylized Poolside Lounger + Side Table
function Lounger({ position, rotation = [0, 0, 0], textures }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.2, 2.1]} />
        <meshStandardMaterial map={textures.teak} roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.36, 0.22]} castShadow>
        <boxGeometry args={[0.84, 0.12, 1.48]} />
        <meshStandardMaterial map={textures.linen} color="#F6F1E8" roughness={0.88} />
      </mesh>
      <mesh position={[0, 0.56, -0.7]} rotation={[0.52, 0, 0]} castShadow>
        <boxGeometry args={[0.84, 0.12, 0.68]} />
        <meshStandardMaterial map={textures.linen} color="#F6F1E8" roughness={0.88} />
      </mesh>
    </group>
  );
}

// Woven Ivory Beach/Pool Parasol
function Umbrella({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.45, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 2.9, 8]} />
        <meshStandardMaterial color="#6D4B32" roughness={0.75} />
      </mesh>
      <mesh position={[0, 2.75, 0]} castShadow>
        <coneGeometry args={[1.65, 0.65, 8]} />
        <meshStandardMaterial color="#F2E8D8" roughness={0.9} flatShading />
      </mesh>
    </group>
  );
}

export default function InfinityPool({ textures, poolWaterMat, rigRef }) {
  const underwaterLightsRef = useRef([]);
  const barGlowRef = useRef(null);

  useFrame(() => {
    const tod = rigRef.current.timeOfDay;
    const poolGlow = 0.6 + tod * 2.1;
    underwaterLightsRef.current.forEach((m) => {
      if (m) m.emissiveIntensity = poolGlow;
    });
    if (barGlowRef.current) {
      barGlowRef.current.emissiveIntensity = 0.9 + tod * 1.8;
    }
  });

  return (
    <group name="infinity-pool-terrace">
      {/* Expansive Teak Sun Deck (x: -17.5..+17.5, z: -33.5..-18.2) */}
      <mesh position={[0, 0.12, -25.8]} receiveShadow>
        <boxGeometry args={[35, 0.24, 15.6]} />
        <meshStandardMaterial map={textures.teakDeck} color="#8E6747" roughness={0.76} />
      </mesh>

      {/* Dark Basalt Infinity Pool Coping Basin (x: -11.8..+11.8, z: -31.8..-20.6) */}
      <mesh position={[0, 0.14, -26.2]} receiveShadow>
        <boxGeometry args={[24.4, 0.28, 11.8]} />
        <meshStandardMaterial map={textures.basalt} color="#4A4E49" roughness={0.78} />
      </mesh>

      {/* Recessed Emerald Tile Pool Interior Bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.29, -26.2]}>
        <planeGeometry args={[23.2, 10.6]} />
        <meshStandardMaterial map={textures.poolTile} roughness={0.45} />
      </mesh>

      {/* Animated Custom GLSL Reflective Infinity Water Surface */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.34, -26.2]}
        material={poolWaterMat}
      >
        <planeGeometry args={[23.4, 10.8, 36, 20]} />
      </mesh>

      {/* Infinity Edge Spillover Waterfall Veil on North Face (-Z) */}
      <mesh position={[0, -0.55, -31.75]}>
        <planeGeometry args={[23.4, 1.8]} />
        <meshStandardMaterial
          color="#5CC8BE"
          transparent
          opacity={0.42}
          roughness={0.12}
          metalness={0.2}
        />
      </mesh>

      {/* Glowing Warm Submerged Pool Edge Strip Lights */}
      {[-8, -2.6, 2.6, 8].map((lx, i) => (
        <mesh key={lx} position={[lx, 0.31, -20.85]}>
          <boxGeometry args={[0.9, 0.08, 0.12]} />
          <meshStandardMaterial
            ref={(el) => {
              underwaterLightsRef.current[i] = el;
            }}
            color="#9CF5E9"
            emissive="#4CD9CA"
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}

      {/* Subtle Floating Pool Lotus Lanterns */}
      {[[-4.5, -24.5], [1.8, -27.2], [6.2, -25.0], [-7.5, -28.0]].map(([fx, fz], i) => (
        <group key={i} position={[fx, 0.38, fz]}>
          <mesh>
            <octahedronGeometry args={[0.2, 0]} />
            <meshStandardMaterial color="#FFF1CC" emissive="#FFBA5E" emissiveIntensity={1.6} />
          </mesh>
        </group>
      ))}

      {/* Poolside Loungers & Woven Parasols (West Side Deck) */}
      {[-22.2, -25.2, -28.2].map((lz) => (
        <Lounger key={lz} position={[-14.2, 0.24, lz]} rotation={[0, Math.PI / 2, 0]} textures={textures} />
      ))}
      <Umbrella position={[-14.2, 0.24, -23.7]} />
      <Umbrella position={[-14.2, 0.24, -26.7]} />

      {/* Architectural Pool Bar Pavilion (East Side Deck) */}
      <group position={[14.4, 0.24, -25.6]} name="pool-bar-pavilion">
        {/* Timber Columns */}
        {[[-2.0, -2.4], [2.0, -2.4], [-2.0, 2.4], [2.0, 2.4]].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, 1.65, cz]} castShadow>
            <cylinderGeometry args={[0.14, 0.16, 3.3, 10]} />
            <meshStandardMaterial map={textures.teak} roughness={0.72} />
          </mesh>
        ))}
        {/* Carved Limestone Bar Counter Facing Pool */}
        <mesh position={[-1.05, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.0, 1.12, 4.6]} />
          <meshStandardMaterial map={textures.limestone} color="#EFE7DA" roughness={0.55} />
        </mesh>
        {/* Warm Under-bar & Canopy Glow */}
        <mesh position={[-1.58, 0.96, 0]}>
          <boxGeometry args={[0.06, 0.08, 4.2]} />
          <meshStandardMaterial
            ref={barGlowRef}
            color="#FFEAB8"
            emissive="#FFB456"
            emissiveIntensity={1.2}
          />
        </mesh>
        {/* Bar Stools */}
        {[-1.5, -0.5, 0.5, 1.5].map((sz) => (
          <group key={sz} position={[-1.95, 0, sz]}>
            <mesh position={[0, 0.36, 0]}><cylinderGeometry args={[0.045, 0.13, 0.72, 10]} /><meshStandardMaterial color="#3B3A35" /></mesh>
            <mesh position={[0, 0.75, 0]} castShadow><cylinderGeometry args={[0.25, 0.23, 0.1, 14]} /><meshStandardMaterial color="#F2ECE0" roughness={0.85} /></mesh>
          </group>
        ))}
        {/* Overhanging Sloped Teak Canopy */}
        <mesh position={[0, 3.4, 0]} castShadow>
          <boxGeometry args={[5.4, 0.28, 6.2]} />
          <meshStandardMaterial map={textures.teak} color="#6D4B32" roughness={0.72} />
        </mesh>
        <mesh position={[0, 3.82, 0]} castShadow>
          <boxGeometry args={[4.4, 0.36, 5.2]} />
          <meshStandardMaterial color="#324036" roughness={0.86} />
        </mesh>
      </group>
    </group>
  );
}
