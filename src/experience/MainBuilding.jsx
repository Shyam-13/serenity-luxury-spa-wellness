import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Main Multi-Story Architectural Resort Building (x: -16..+16, z: -18..-2, y: 0..8.6)
// Floor 1 (y: 0..4.2): West Spa Wing | Open Grand Atrium (x: -3..+3) | East Fine Dining Wing
// Floor 2 (y: 4.2..8.2): Luxury Guest Suite with open central atrium stairwell so camera descends smoothly!
export default function MainBuilding({ textures, rigRef }) {
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const coveLightsRef = useRef([]);

  useFrame(() => {
    const slide = THREE.MathUtils.clamp(rigRef.current.balconyOpen, 0, 1);
    if (leftDoorRef.current) leftDoorRef.current.position.x = -1.6 - slide * 2.3;
    if (rightDoorRef.current) rightDoorRef.current.position.x = 1.6 + slide * 2.3;

    const glow = 0.55 + rigRef.current.timeOfDay * 1.45;
    coveLightsRef.current.forEach((m) => {
      if (m) m.emissiveIntensity = glow;
    });
  });

  const plasterMat = (
    <meshStandardMaterial map={textures.limestone} color="#E9E0D0" roughness={0.82} />
  );
  const teakMat = (
    <meshStandardMaterial map={textures.teak} color="#7A5539" roughness={0.68} />
  );
  const darkRoofMat = (
    <meshStandardMaterial color="#324036" roughness={0.86} />
  );
  const glassMat = (
    <meshPhysicalMaterial
      color="#CDE3DF"
      transparent
      opacity={0.28}
      roughness={0.08}
      metalness={0.12}
      reflectivity={0.9}
    />
  );

  return (
    <group name="main-resort-building">
      {/* Ground Floor Raised Plinth (y: 0..0.18) */}
      <mesh position={[0, 0.09, -10]} receiveShadow>
        <boxGeometry args={[32.8, 0.18, 17.2]} />
        <meshStandardMaterial map={textures.basalt} color="#5C5F58" roughness={0.82} />
      </mesh>
      {/* Interior Polished Travertine Floor */}
      <mesh position={[0, 0.19, -10]} receiveShadow>
        <boxGeometry args={[31.4, 0.04, 15.8]} />
        <meshStandardMaterial map={textures.limestone} color="#E8DFCF" roughness={0.62} />
      </mesh>

      {/* --- GROUND FLOOR EXTERIOR WALLS (y: 0.18..4.2) --- */}
      {/* South Facade (z = -2): Wide open central lobby portal (x: -3.2..+3.2) */}
      <mesh position={[-9.6, 2.18, -2]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 4.0, 0.45]} />
        {plasterMat}
      </mesh>
      <mesh position={[9.6, 2.18, -2]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 4.0, 0.45]} />
        {plasterMat}
      </mesh>
      {/* Architectural Teak Louvre Screens along South Facade */}
      {[-13.5, -12.3, -11.1, 11.1, 12.3, 13.5].map((lx) => (
        <mesh key={lx} position={[lx, 2.18, -1.65]} castShadow>
          <boxGeometry args={[0.18, 3.85, 0.36]} />
          {teakMat}
        </mesh>
      ))}

      {/* West Wall (Spa exterior) */}
      <mesh position={[-15.8, 2.18, -10]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 4.0, 16.4]} />
        {plasterMat}
      </mesh>
      {/* East Wall (Fine Dining with panoramic jungle window cutouts) */}
      <mesh position={[15.8, 0.85, -10]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 1.35, 16.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[15.8, 3.7, -10]} castShadow>
        <boxGeometry args={[0.45, 0.95, 16.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[15.8, 2.35, -10]}>{/* translucent window glass */}
        <boxGeometry args={[0.1, 1.9, 14.8]} />
        {glassMat}
      </mesh>

      {/* North Facade (z = -18, facing Infinity Pool!) */}
      {/* West side solid Spa back wall */}
      <mesh position={[-9.6, 2.18, -18]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 4.0, 0.45]} />
        {plasterMat}
      </mesh>
      {/* Center Atrium North wall opening left/right piers */}
      <mesh position={[4.6, 2.18, -18]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 4.0, 0.45]} />
        {plasterMat}
      </mesh>
      {/* East Wing Dining North wall leaves WIDE 6.5m open portal (x: 6.2..12.8) to Infinity Pool! */}
      <mesh position={[14.3, 2.18, -18]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 4.0, 0.45]} />
        {plasterMat}
      </mesh>

      {/* Interior Partition Framing: Open archways at x=-3 (Spa) and x=+3 (Dining) */}
      {/* Leave wide open 7.2m horizontal portals around z=-10 so camera glides seamlessly! */}
      <mesh position={[-3.0, 2.18, -4.1]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 4.0, 4.2]} />
        {plasterMat}
      </mesh>
      <mesh position={[-3.0, 2.18, -15.8]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 4.0, 4.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[3.0, 2.18, -4.1]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 4.0, 4.2]} />
        {plasterMat}
      </mesh>
      <mesh position={[3.0, 2.18, -15.8]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 4.0, 4.4]} />
        {plasterMat}
      </mesh>

      {/* --- SECOND FLOOR SLAB (y = 4.2) WITH OPEN CENTRAL ATRIUM VOID --- */}
      {/* Left slab (Spa ceiling / Suite bed floor: x=-16.4..-2.8) */}
      <mesh position={[-9.6, 4.2, -10]} castShadow receiveShadow>
        <boxGeometry args={[13.6, 0.36, 17.6]} />
        {plasterMat}
      </mesh>
      {/* Right slab (Dining ceiling / Suite lounge floor: x=+2.8..+16.4) */}
      <mesh position={[9.6, 4.2, -10]} castShadow receiveShadow>
        <boxGeometry args={[13.6, 0.36, 17.6]} />
        {plasterMat}
      </mesh>
      {/* Front bridge slab over entrance lobby (z=-4.8..-0.6, x=-2.8..+2.8) */}
      <mesh position={[0, 4.2, -2.7]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 0.36, 4.2]} />
        {plasterMat}
      </mesh>
      {/* North bridge slab overlooking pool (z=-18.8..-14.6, x=-2.8..+2.8) */}
      <mesh position={[0, 4.2, -16.7]} castShadow receiveShadow>
        <boxGeometry args={[5.6, 0.36, 4.2]} />
        {plasterMat}
      </mesh>

      {/* Front Cantilevered Teak Balcony Apron (z: -1.8..+1.8) */}
      <mesh position={[0, 4.18, 0.15]} castShadow receiveShadow>
        <boxGeometry args={[28, 0.28, 3.6]} />
        <meshStandardMaterial map={textures.teak} color="#805B3E" roughness={0.74} />
      </mesh>
      {/* Subtle Glass Balcony Guardrail (split leaving central arrival opening subtle/low) */}
      <mesh position={[-9.2, 4.82, 1.85]}>
        <boxGeometry args={[9.4, 0.96, 0.08]} />
        {glassMat}
      </mesh>
      <mesh position={[9.2, 4.82, 1.85]}>
        <boxGeometry args={[9.4, 0.96, 0.08]} />
        {glassMat}
      </mesh>
      {/* Teak Balcony Top Rail */}
      <mesh position={[-9.2, 5.32, 1.85]}>
        <boxGeometry args={[9.6, 0.1, 0.16]} />
        {teakMat}
      </mesh>
      <mesh position={[9.2, 5.32, 1.85]}>
        <boxGeometry args={[9.6, 0.1, 0.16]} />
        {teakMat}
      </mesh>

      {/* Warm Architectural Cove Strip Lighting Under Second-Floor Overhang */}
      <mesh position={[0, 3.98, -0.4]}>
        <boxGeometry args={[26.5, 0.08, 0.12]} />
        <meshStandardMaterial
          ref={(el) => {
            coveLightsRef.current[0] = el;
          }}
          color="#FFF2CE"
          emissive="#FFB95E"
          emissiveIntensity={0.85}
        />
      </mesh>
      <mesh position={[0, 3.98, -19.1]}>
        <boxGeometry args={[26.5, 0.08, 0.12]} />
        <meshStandardMaterial
          ref={(el) => {
            coveLightsRef.current[1] = el;
          }}
          color="#FFF2CE"
          emissive="#FFB95E"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Exterior Structural Teak Columns */}
      {[-14.8, -6.2, 6.2, 14.8].map((cx) => (
        <mesh key={cx} position={[cx, 2.15, -1.65]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 4.1, 12]} />
          {teakMat}
        </mesh>
      ))}
      {[-14.8, -6.2, 6.2, 14.8].map((cx) => (
        <mesh key={`n-${cx}`} position={[cx, 2.15, -18.2]} castShadow>
          <cylinderGeometry args={[0.24, 0.28, 4.1, 12]} />
          {teakMat}
        </mesh>
      ))}

      {/* --- SECOND FLOOR SUITE WALLS (y: 4.35..8.2) --- */}
      {/* South Wall with WIDE central sliding glass door opening (x: -3.2..+3.2) */}
      <mesh position={[-9.5, 6.3, -2]} castShadow receiveShadow>
        <boxGeometry args={[12.6, 3.9, 0.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[9.5, 6.3, -2]} castShadow receiveShadow>
        <boxGeometry args={[12.6, 3.9, 0.4]} />
        {plasterMat}
      </mesh>

      {/* Physically Sliding Glass Balcony Doors on Floor 2 */}
      <group ref={leftDoorRef} position={[-1.6, 6.25, -1.95]}>
        <mesh>{glassMat}<boxGeometry args={[3.1, 3.6, 0.08]} /></mesh>
        <mesh position={[1.5, 0, 0]}><boxGeometry args={[0.12, 3.7, 0.14]} />{teakMat}</mesh>
        <mesh position={[-1.5, 0, 0]}><boxGeometry args={[0.12, 3.7, 0.14]} />{teakMat}</mesh>
      </group>
      <group ref={rightDoorRef} position={[1.6, 6.25, -1.95]}>
        <mesh>{glassMat}<boxGeometry args={[3.1, 3.6, 0.08]} /></mesh>
        <mesh position={[-1.5, 0, 0]}><boxGeometry args={[0.12, 3.7, 0.14]} />{teakMat}</mesh>
        <mesh position={[1.5, 0, 0]}><boxGeometry args={[0.12, 3.7, 0.14]} />{teakMat}</mesh>
      </group>

      {/* West & East Suite Walls */}
      <mesh position={[-15.8, 6.3, -10]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 3.9, 16.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[15.8, 6.3, -10]} castShadow receiveShadow>
        <boxGeometry args={[0.45, 3.9, 16.4]} />
        {plasterMat}
      </mesh>
      {/* North Panoramic Window Wall (z = -18, wide open jungle/pool overlook!) */}
      <mesh position={[-12.2, 6.3, -18]} castShadow receiveShadow>
        <boxGeometry args={[7.2, 3.9, 0.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[12.2, 6.3, -18]} castShadow receiveShadow>
        <boxGeometry args={[7.2, 3.9, 0.4]} />
        {plasterMat}
      </mesh>
      <mesh position={[0, 4.95, -18]}>
        <boxGeometry args={[17.2, 1.15, 0.25]} />
        {plasterMat}
      </mesh>
      <mesh position={[0, 6.65, -18]}>
        <boxGeometry args={[17.2, 2.35, 0.08]} />
        {glassMat}
      </mesh>

      {/* Upper-Floor Roof Slab & Sweeping Cantilevered Tropical Hip Roof */}
      <mesh position={[0, 8.32, -10]} castShadow receiveShadow>
        <boxGeometry args={[35.2, 0.36, 20.6]} />
        {teakMat}
      </mesh>
      <mesh position={[0, 8.75, -10]} castShadow>
        <boxGeometry args={[36.4, 0.46, 21.8]} />
        {darkRoofMat}
      </mesh>
      {/* Sculptural Upper Clerestory Roof Crown */}
      <mesh position={[0, 9.75, -10]} castShadow>
        <boxGeometry args={[21, 1.45, 11.2]} />
        {plasterMat}
      </mesh>
      <mesh position={[0, 10.75, -10]} castShadow>
        <boxGeometry args={[24.2, 0.48, 14.2]} />
        {darkRoofMat}
      </mesh>
      {/* Decorative Roof Ridge */}
      <mesh position={[0, 11.25, -10]} castShadow>
        <boxGeometry args={[14.4, 0.36, 6.4]} />
        <meshStandardMaterial color="#BFA26B" metalness={0.5} roughness={0.38} />
      </mesh>
    </group>
  );
}
