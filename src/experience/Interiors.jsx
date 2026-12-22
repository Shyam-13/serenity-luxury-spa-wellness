import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';

// Stylized Potted Monstera Plant helper
function PottedPlant({ position, scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.22, 0.76, 12]} />
        <meshStandardMaterial color="#D6C9B4" roughness={0.85} />
      </mesh>
      {[0, 1.2, 2.4, 3.6, 4.8].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * 0.22, 0.92 + (i % 2) * 0.22, Math.sin(ang) * 0.22]}
          rotation={[0.45, ang, 0.25]}
          castShadow
        >
          <dodecahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#3E7345' : '#4E874E'} roughness={0.74} flatShading />
        </mesh>
      ))}
    </group>
  );
}

// Flickering warm candle cluster
function CandleCluster({ position, flameRefs, baseIndex }) {
  const offsets = [
    [0, 0, 0.26],
    [0.14, 0.08, 0.18],
    [-0.12, -0.06, 0.22],
  ];
  return (
    <group position={position}>
      {offsets.map(([ox, oz, h], i) => (
        <group key={i} position={[ox, 0, oz]}>
          <mesh position={[0, h / 2, 0]}>
            <cylinderGeometry args={[0.045, 0.05, h, 8]} />
            <meshStandardMaterial color="#F5EBDC" roughness={0.7} />
          </mesh>
          <mesh position={[0, h + 0.05, 0]}>
            <octahedronGeometry args={[0.04, 0]} />
            <meshStandardMaterial
              ref={(el) => {
                flameRefs.current[baseIndex + i] = el;
              }}
              color="#FFF1C2"
              emissive="#FFAC42"
              emissiveIntensity={2.6}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Interiors({ textures, jacuzziWaterMat, rigRef }) {
  const flameRefs = useRef([]);
  const steamRefs = useRef([]);
  const interiorLightRefs = useRef([]);

  const steamParticles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: (Math.sin(i * 2.1) * 1.15),
        z: (Math.cos(i * 3.3) * 1.15),
        speed: 0.35 + (i % 4) * 0.1,
        phase: i * 0.7,
      })),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const tod = rigRef.current.timeOfDay;

    // Gentle candle flicker
    flameRefs.current.forEach((m, i) => {
      if (!m) return;
      m.emissiveIntensity = 2.0 + Math.sin(t * 7.5 + i * 1.9) * 0.45 + tod * 0.9;
    });

    // Jacuzzi rising steam wisps
    steamRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const p = steamParticles[i];
      const life = ((t * p.speed + p.phase) % 2.4) / 2.4;
      mesh.position.set(p.x + Math.sin(t + i) * 0.15, 0.75 + life * 1.9, p.z + Math.cos(t + i) * 0.15);
      const s = 0.25 + life * 0.55;
      mesh.scale.set(s, s * 0.65, s);
      if (mesh.material) {
        mesh.material.opacity = Math.sin(life * Math.PI) * 0.22;
      }
    });

    // Warm interior lights brighten gracefully toward dusk
    interiorLightRefs.current.forEach((l) => {
      if (l) l.intensity = 10 + tod * 16;
    });
  });

  return (
    <group name="resort-interiors">
      {/* ================================================================
          SCENE 04 — LUXURY GUEST ROOM SUITE (Floor 2: y = 4.38)
          Bed Wing: West (x=-9..-3) | Lounge Wing: East (x=+3..+11)
         ================================================================ */}
      <group name="luxury-guest-suite" position={[0, 4.38, -10.5]}>
        {/* Warm Suite Lighting */}
        <pointLight
          ref={(el) => { interiorLightRefs.current[0] = el; }}
          position={[-5.5, 3.0, 0.2]}
          color="#FFD8A1"
          intensity={14}
          distance={14}
          decay={2}
        />
        <pointLight
          ref={(el) => { interiorLightRefs.current[1] = el; }}
          position={[6.5, 3.0, 0.2]}
          color="#FFD8A1"
          intensity={14}
          distance={14}
          decay={2}
        />

        {/* Woven Linen Area Rug Under Bed */}
        <mesh position={[-6.8, 0.02, 0]} receiveShadow>
          <boxGeometry args={[6.4, 0.04, 5.8]} />
          <meshStandardMaterial map={textures.linen} color="#DFD4C2" roughness={0.94} />
        </mesh>

        {/* King-Size Canopy Bed */}
        <group position={[-6.8, 0, -0.5]}>
          {/* Teak Platform Base */}
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.44, 3.8]} />
            <meshStandardMaterial map={textures.teak} roughness={0.72} />
          </mesh>
          {/* Mattress & Soft Ivory Duvet */}
          <mesh position={[0, 0.58, 0.05]} castShadow receiveShadow>
            <boxGeometry args={[3.0, 0.36, 3.45]} />
            <meshStandardMaterial map={textures.linen} color="#F7F2EA" roughness={0.88} />
          </mesh>
          {/* Sage Folded Throw Blanket */}
          <mesh position={[0, 0.78, 0.95]} castShadow>
            <boxGeometry args={[3.04, 0.08, 1.1]} />
            <meshStandardMaterial color="#4D6654" roughness={0.9} />
          </mesh>
          {/* Stacked Pillows */}
          {[-0.78, 0.78].map((px) => (
            <group key={px} position={[px, 0.88, -1.15]}>
              <mesh castShadow>
                <boxGeometry args={[1.15, 0.24, 0.62]} />
                <meshStandardMaterial color="#FAF6EF" roughness={0.88} />
              </mesh>
              <mesh position={[0, 0.04, 0.35]} rotation={[-0.25, 0, 0]} castShadow>
                <boxGeometry args={[0.72, 0.2, 0.36]} />
                <meshStandardMaterial color="#CBB386" roughness={0.86} />
              </mesh>
            </group>
          ))}
          {/* Sculpted Wood Headboard Panel */}
          <mesh position={[0, 1.25, -1.85]} castShadow>
            <boxGeometry args={[5.4, 2.35, 0.16]} />
            <meshStandardMaterial map={textures.teak} color="#6E4C32" roughness={0.72} />
          </mesh>
          {/* Four Canopy Posts + Top Frame */}
          {[[-1.65, -1.78], [1.65, -1.78], [-1.65, 1.78], [1.65, 1.78]].map(([cx, cz], i) => (
            <mesh key={i} position={[cx, 1.55, cz]} castShadow>
              <boxGeometry args={[0.1, 3.1, 0.1]} />
              <meshStandardMaterial map={textures.teak} color="#5B3D26" roughness={0.7} />
            </mesh>
          ))}
          <mesh position={[0, 3.1, -1.78]}><boxGeometry args={[3.4, 0.09, 0.1]} /><meshStandardMaterial color="#5B3D26" /></mesh>
          <mesh position={[0, 3.1, 1.78]}><boxGeometry args={[3.4, 0.09, 0.1]} /><meshStandardMaterial color="#5B3D26" /></mesh>
          <mesh position={[-1.65, 3.1, 0]}><boxGeometry args={[0.1, 0.09, 3.6]} /><meshStandardMaterial color="#5B3D26" /></mesh>
          <mesh position={[1.65, 3.1, 0]}><boxGeometry args={[0.1, 0.09, 3.6]} /><meshStandardMaterial color="#5B3D26" /></mesh>

          {/* Bedside Nightstands + Glowing Warm Pendant Lamps */}
          {[-2.25, 2.25].map((nx) => (
            <group key={nx} position={[nx, 0, -1.25]}>
              <mesh position={[0, 0.3, 0]} castShadow>
                <boxGeometry args={[0.72, 0.6, 0.62]} />
                <meshStandardMaterial map={textures.teak} roughness={0.72} />
              </mesh>
              <mesh position={[0, 1.55, 0]}>
                <cylinderGeometry args={[0.18, 0.24, 0.28, 12]} />
                <meshStandardMaterial color="#FFF0CB" emissive="#FFB85C" emissiveIntensity={1.6} />
              </mesh>
              <mesh position={[0, 2.35, 0]}>
                <cylinderGeometry args={[0.012, 0.012, 1.4, 6]} />
                <meshStandardMaterial color="#3A3832" />
              </mesh>
            </group>
          ))}
        </group>

        {/* Framed Botanical Wall Painting */}
        <mesh position={[-6.8, 2.35, -7.25]}>
          <boxGeometry args={[3.1, 2.2, 0.1]} />
          <meshStandardMaterial color="#BFA26B" metalness={0.45} roughness={0.4} />
        </mesh>
        <mesh position={[-6.8, 2.35, -7.19]}>
          <planeGeometry args={[2.9, 2.0]} />
          <meshStandardMaterial map={textures.suiteArt} roughness={0.75} />
        </mesh>

        {/* Luxury Lounge Seating Area (East Wing of Floor 2) */}
        <group position={[6.8, 0, -0.5]}>
          {/* Rug */}
          <mesh position={[0, 0.02, 0]} receiveShadow>
            <boxGeometry args={[5.8, 0.04, 5.2]} />
            <meshStandardMaterial map={textures.linen} color="#DCD1BE" roughness={0.94} />
          </mesh>
          {/* Curved-Style Soft Ivory Sofa */}
          <group position={[0, 0, -1.6]}>
            <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.6, 0.42, 1.15]} />
              <meshStandardMaterial map={textures.linen} color="#F3EDE2" roughness={0.88} />
            </mesh>
            <mesh position={[0, 0.78, -0.45]} castShadow>
              <boxGeometry args={[3.6, 0.68, 0.32]} />
              <meshStandardMaterial map={textures.linen} color="#ECE4D6" roughness={0.9} />
            </mesh>
            {[-1.68, 1.68].map((ax) => (
              <mesh key={ax} position={[ax, 0.64, 0]} castShadow>
                <boxGeometry args={[0.26, 0.56, 1.15]} />
                <meshStandardMaterial color="#ECE4D6" roughness={0.88} />
              </mesh>
            ))}
            {/* Accent Cushions */}
            <mesh position={[-1.15, 0.74, -0.18]} rotation={[0.1, 0.25, 0]}>
              <boxGeometry args={[0.55, 0.45, 0.16]} />
              <meshStandardMaterial color="#4D6654" roughness={0.88} />
            </mesh>
            <mesh position={[1.15, 0.74, -0.18]} rotation={[0.1, -0.25, 0]}>
              <boxGeometry args={[0.55, 0.45, 0.16]} />
              <meshStandardMaterial color="#CBB386" roughness={0.88} />
            </mesh>
          </group>
          {/* Sculptural Travertine Coffee Table */}
          <mesh position={[0, 0.28, 0.65]} castShadow receiveShadow>
            <cylinderGeometry args={[1.05, 0.92, 0.48, 24]} />
            <meshStandardMaterial map={textures.limestone} color="#E6DDCF" roughness={0.68} />
          </mesh>
          {/* Ceramic Vase + Botanical Branch */}
          <mesh position={[0.1, 0.72, 0.6]} castShadow>
            <cylinderGeometry args={[0.12, 0.2, 0.44, 14]} />
            <meshStandardMaterial color="#FAF6EF" roughness={0.45} />
          </mesh>
          <mesh position={[0.1, 1.08, 0.6]}>
            <dodecahedronGeometry args={[0.18, 0]} />
            <meshStandardMaterial color="#4A7E4B" roughness={0.78} flatShading />
          </mesh>
          {/* Lounge Floor Lamp */}
          <group position={[2.45, 0, -1.6]}>
            <mesh position={[0, 1.05, 0]}><cylinderGeometry args={[0.03, 0.04, 2.1, 8]} /><meshStandardMaterial color="#BFA26B" metalness={0.6} roughness={0.32} /></mesh>
            <mesh position={[0, 2.05, 0]}>
              <cylinderGeometry args={[0.28, 0.36, 0.38, 16]} />
              <meshStandardMaterial color="#FFF1CF" emissive="#FFB95E" emissiveIntensity={1.6} />
            </mesh>
          </group>
        </group>

        <PottedPlant position={[-13.8, 0, 2.2]} scale={1.25} />
        <PottedPlant position={[13.6, 0, 2.0]} scale={1.15} />
        {/* Mezzanine Safety Glass Railing Framing Open Central Atrium */}
        <mesh position={[-2.85, 0.52, 0.5]}>
          <boxGeometry args={[0.08, 1.0, 9.2]} />
          <meshPhysicalMaterial color="#CDE3DF" transparent opacity={0.28} roughness={0.1} />
        </mesh>
        <mesh position={[2.85, 0.52, 0.5]}>
          <boxGeometry args={[0.08, 1.0, 9.2]} />
          <meshPhysicalMaterial color="#CDE3DF" transparent opacity={0.28} roughness={0.1} />
        </mesh>
      </group>

      {/* ================================================================
          SCENE 05 — PREMIUM SPA & WELLNESS (Floor 1 West Wing: x=-15.5..-3.0)
         ================================================================ */}
      <group name="spa-wellness-wing" position={[0, 0.21, 0]}>
        <pointLight
          ref={(el) => { interiorLightRefs.current[2] = el; }}
          position={[-9.5, 3.3, -10.2]}
          color="#FFC885"
          intensity={14}
          distance={16}
          decay={2}
        />

        {/* Two Luxury Massage Beds */}
        {[-6.8, -13.0].map((bz, idx) => (
          <group key={bz} position={[-7.6, 0, bz]}>
            <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.35, 0.68, 2.7]} />
              <meshStandardMaterial map={textures.teak} color="#6F4C33" roughness={0.72} />
            </mesh>
            <mesh position={[0, 0.74, 0]} castShadow>
              <boxGeometry args={[1.22, 0.16, 2.55]} />
              <meshStandardMaterial map={textures.linen} color="#F7F1E7" roughness={0.88} />
            </mesh>
            {/* Rolled Towels */}
            <mesh position={[0, 0.88, -0.95]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.11, 0.11, 0.85, 12]} />
              <meshStandardMaterial color="#EAE1D2" roughness={0.92} />
            </mesh>
            {/* Floating warm amber pendant above bed */}
            <mesh position={[0, 2.85, 0]}>
              <sphereGeometry args={[0.24, 14, 14]} />
              <meshStandardMaterial color="#FFEBBE" emissive="#FFB054" emissiveIntensity={1.5} />
            </mesh>
            <CandleCluster position={[1.05, 0, 0.65]} flameRefs={flameRefs} baseIndex={idx * 3} />
          </group>
        ))}

        {/* Sunken Circular Limestone JACUZZI with Glowing Water & Rising Steam */}
        <group position={[-12.6, 0, -9.8]} name="spa-jacuzzi">
          {/* Carved Outer Rim */}
          <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[2.55, 2.75, 0.76, 28]} />
            <meshStandardMaterial map={textures.basalt} color="#5C6058" roughness={0.8} />
          </mesh>
          {/* Warm Animated Water Surface */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.78, 0]}
            material={jacuzziWaterMat}
          >
            <circleGeometry args={[2.05, 28]} />
          </mesh>
          {/* Underwater Warm Teal Glow */}
          <pointLight position={[0, 0.9, 0]} color="#6BE6D6" intensity={5} distance={6.5} decay={2} />
          {/* Rim Candles */}
          <CandleCluster position={[2.2, 0.76, 0.6]} flameRefs={flameRefs} baseIndex={6} />
          <CandleCluster position={[-2.1, 0.76, -0.7]} flameRefs={flameRefs} baseIndex={9} />
          {/* Animated Rising Steam Wisps */}
          {steamParticles.map((_, i) => (
            <mesh
              key={i}
              ref={(el) => {
                steamRefs.current[i] = el;
              }}
              position={[0, 1.1, 0]}
            >
              <sphereGeometry args={[0.45, 8, 8]} />
              <meshBasicMaterial color="#F5EFE6" transparent opacity={0.14} depthWrite={false} />
            </mesh>
          ))}
        </group>

        {/* Spa Relaxation Daybed Lounge */}
        <group position={[-11.8, 0, -15.4]}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.44, 1.65]} />
            <meshStandardMaterial map={textures.teak} roughness={0.72} />
          </mesh>
          <mesh position={[0, 0.54, 0]} castShadow>
            <boxGeometry args={[3.1, 0.22, 1.48]} />
            <meshStandardMaterial color="#F4EDE2" roughness={0.88} />
          </mesh>
        </group>
        <PottedPlant position={[-14.6, 0, -4.6]} scale={1.1} />
        <PottedPlant position={[-14.6, 0, -15.6]} scale={1.1} />
      </group>

      {/* ================================================================
          SCENE 06 — FINE DINING RESTAURANT (Floor 1 East Wing: x=+3.0..+15.5)
         ================================================================ */}
      <group name="fine-dining-wing" position={[0, 0.21, 0]}>
        <pointLight
          ref={(el) => { interiorLightRefs.current[3] = el; }}
          position={[9.5, 3.2, -10.5]}
          color="#FFD69C"
          intensity={16}
          distance={18}
          decay={2}
        />

        {/* Three Stylized Luxury Dining Table Ensembles */}
        {[
          [6.8, -6.2],
          [7.4, -12.8],
          [11.4, -6.6],
        ].map(([tx, tz], idx) => (
          <group key={idx} position={[tx, 0, tz]}>
            {/* Pedestal Table */}
            <mesh position={[0, 0.38, 0]} castShadow>
              <cylinderGeometry args={[0.14, 0.28, 0.76, 12]} />
              <meshStandardMaterial color="#4D3726" roughness={0.7} />
            </mesh>
            <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.05, 1.02, 0.08, 22]} />
              <meshStandardMaterial map={textures.teak} color="#825A3C" roughness={0.55} />
            </mesh>
            {/* Place Setting Plates & Glowing Center Candle */}
            {[0, 1.57, 3.14, 4.71].map((ang, p) => (
              <mesh key={p} position={[Math.cos(ang) * 0.62, 0.84, Math.sin(ang) * 0.62]}>
                <cylinderGeometry args={[0.17, 0.14, 0.03, 14]} />
                <meshStandardMaterial color="#FAF6EE" roughness={0.35} />
              </mesh>
            ))}
            <mesh position={[0, 0.9, 0]}>
              <cylinderGeometry args={[0.06, 0.06, 0.16, 10]} />
              <meshStandardMaterial color="#FFF0C4" emissive="#FFAE4A" emissiveIntensity={2.0} />
            </mesh>
            {/* Sculpted Dining Chairs */}
            {[0.4, 1.97, 3.54, 5.11].map((ang, c) => (
              <group
                key={c}
                position={[Math.cos(ang) * 1.38, 0, Math.sin(ang) * 1.38]}
                rotation={[0, -ang + Math.PI / 2, 0]}
              >
                <mesh position={[0, 0.44, 0]} castShadow>
                  <boxGeometry args={[0.52, 0.09, 0.5]} />
                  <meshStandardMaterial color="#DFD4C2" roughness={0.86} />
                </mesh>
                <mesh position={[0, 0.72, -0.22]} castShadow>
                  <boxGeometry args={[0.5, 0.52, 0.08]} />
                  <meshStandardMaterial map={textures.teak} roughness={0.72} />
                </mesh>
                <mesh position={[0, 0.22, 0]}>
                  <boxGeometry args={[0.42, 0.42, 0.42]} />
                  <meshStandardMaterial map={textures.teak} roughness={0.74} />
                </mesh>
              </group>
            ))}
            {/* Hanging Brass Pendant Lamp */}
            <mesh position={[0, 3.1, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 1.5, 6]} />
              <meshStandardMaterial color="#3A352E" />
            </mesh>
            <mesh position={[0, 2.38, 0]}>
              <coneGeometry args={[0.38, 0.28, 16, 1, true]} />
              <meshStandardMaterial color="#CBB386" metalness={0.68} roughness={0.28} side={2} />
            </mesh>
            <mesh position={[0, 2.32, 0]}>
              <sphereGeometry args={[0.1, 10, 10]} />
              <meshStandardMaterial color="#FFF3CC" emissive="#FFB85E" emissiveIntensity={2.2} />
            </mesh>
          </group>
        ))}

        {/* Marble Chef Counter & Open Preparation Station (East Side) */}
        <group position={[13.6, 0, -11.4]} name="chef-counter">
          <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.35, 1.04, 6.4]} />
            <meshStandardMaterial map={textures.limestone} color="#F2ECE0" roughness={0.38} />
          </mesh>
          {/* Styled Food Presentation Plates Along Counter */}
          {[-1.8, -0.5, 0.8, 2.1].map((pz, i) => (
            <group key={i} position={[0, 1.08, pz]}>
              <mesh><cylinderGeometry args={[0.24, 0.2, 0.04, 14]} /><meshStandardMaterial color="#FAF7F0" roughness={0.3} /></mesh>
              <mesh position={[0, 0.05, 0]}>
                <dodecahedronGeometry args={[0.11, 0]} />
                <meshStandardMaterial color={i % 2 === 0 ? '#5C8D4E' : '#E08E5A'} roughness={0.6} />
              </mesh>
            </group>
          ))}
          {/* Backlit Display Shelf Behind Counter */}
          <mesh position={[1.45, 1.65, 0]} castShadow>
            <boxGeometry args={[0.5, 2.9, 5.8]} />
            <meshStandardMaterial map={textures.teak} color="#4F3725" roughness={0.72} />
          </mesh>
          <mesh position={[1.18, 1.85, 0]}>
            <boxGeometry args={[0.04, 1.9, 5.2]} />
            <meshStandardMaterial color="#FFE5B2" emissive="#FFB456" emissiveIntensity={0.85} />
          </mesh>
          {/* Counter Bar Stools */}
          {[-2.1, -0.7, 0.7, 2.1].map((sz) => (
            <group key={sz} position={[-1.15, 0, sz]}>
              <mesh position={[0, 0.36, 0]}><cylinderGeometry args={[0.05, 0.14, 0.72, 10]} /><meshStandardMaterial color="#3B3A35" /></mesh>
              <mesh position={[0, 0.74, 0]} castShadow><cylinderGeometry args={[0.26, 0.24, 0.1, 14]} /><meshStandardMaterial color="#DFD4C2" roughness={0.82} /></mesh>
            </group>
          ))}
        </group>

        <PottedPlant position={[4.2, 0, -16.6]} scale={1.15} />
        <PottedPlant position={[14.2, 0, -3.6]} scale={1.2} />
      </group>
    </group>
  );
}
