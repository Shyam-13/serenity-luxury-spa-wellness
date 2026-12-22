import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function ResortArchitecture({
  textures,
  poolWaterMat,
  tubWaterMat,
  rigRef,
}) {
  const leftGateRef = useRef(null);
  const rightGateRef = useRef(null);
  const poolDoorLeftRef = useRef(null);
  const poolDoorRightRef = useRef(null);
  const curtainRefs = useRef([]);
  const candleFlameRefs = useRef([]);
  const warmLightRefs = useRef([]);

  // True hollow sculpted oval stone bathtub geometry (LatheGeometry profile)
  const tubGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.62, 0.0),
      new THREE.Vector2(0.76, 0.18),
      new THREE.Vector2(0.84, 0.56),
      new THREE.Vector2(0.84, 0.72),
      new THREE.Vector2(0.74, 0.72),
      new THREE.Vector2(0.7, 0.5),
      new THREE.Vector2(0.56, 0.16),
      new THREE.Vector2(0.0, 0.14),
    ];
    const geo = new THREE.LatheGeometry(pts, 44);
    geo.computeVertexNormals();
    return geo;
  }, []);

  useEffect(() => () => tubGeo.dispose(), [tubGeo]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const rig = rigRef.current;
    const tod = THREE.MathUtils.clamp(rig.timeOfDay, 0, 1);

    const gateAngle = THREE.MathUtils.clamp(rig.entryDoors, 0, 1) * 1.46;
    if (leftGateRef.current) leftGateRef.current.rotation.y = gateAngle;
    if (rightGateRef.current) rightGateRef.current.rotation.y = -gateAngle;

    const slide = THREE.MathUtils.clamp(rig.poolSlider, 0, 1);
    if (poolDoorLeftRef.current) poolDoorLeftRef.current.position.x = -10.5 - slide * 2.35;
    if (poolDoorRightRef.current) poolDoorRightRef.current.position.x = -7.9 + slide * 2.35;

    curtainRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      mesh.rotation.x = Math.sin(t * 0.7 + i * 1.4) * 0.018;
    });

    candleFlameRefs.current.forEach((m, i) => {
      if (!m) return;
      m.emissiveIntensity = 1.0 + Math.sin(t * 6.0 + i * 1.9) * 0.2;
    });

    // Soft natural interior lamp warmth (never blown out!)
    warmLightRefs.current.forEach((l) => {
      if (l) l.intensity = 6.0 + tod * 4.5;
    });
  });

  // Physically based architectural material presets
  const limestoneProps = {
    map: textures.stone,
    bumpMap: textures.stoneBump,
    bumpScale: 0.025,
    roughness: 0.88,
    metalness: 0.0,
  };
  const marbleProps = {
    map: textures.marble,
    roughnessMap: textures.marbleRough,
    roughness: 0.34,
    metalness: 0.02,
  };
  const teakProps = {
    map: textures.teak,
    bumpMap: textures.teakBump,
    bumpScale: 0.022,
    roughness: 0.68,
    metalness: 0.02,
  };
  const bronzeProps = {
    color: '#34322C',
    metalness: 0.78,
    roughness: 0.38,
  };
  const brassProps = {
    color: '#BEA374',
    metalness: 0.9,
    roughness: 0.28,
  };
  const glassProps = {
    color: '#DFEAE8',
    transparent: true,
    opacity: 0.18,
    roughness: 0.04,
    metalness: 0.05,
    reflectivity: 0.95,
  };

  return (
    <group name="serenity-photoreal-architecture">
      {/* =================================================================
          SCENE 02: ARCHITECTURAL ENTRANCE GATE (z = +16)
         ================================================================= */}
      <group position={[0, 0, 16]} name="luxury-entrance-gate">
        <mesh position={[-11.8, 1.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[15.4, 2.9, 0.7]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[11.8, 1.45, 0]} castShadow receiveShadow>
          <boxGeometry args={[15.4, 2.9, 0.7]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>

        {[-3.85, 3.85].map((px) => (
          <group key={px} position={[px, 0, 0]}>
            <mesh position={[0, 2.6, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.5, 5.2, 1.4]} />
              <meshStandardMaterial {...limestoneProps} />
            </mesh>
            {/* Dark bronze reveal plinth */}
            <mesh position={[0, 0.08, 0]}>
              <boxGeometry args={[1.56, 0.16, 1.46]} />
              <meshStandardMaterial {...bronzeProps} />
            </mesh>
          </group>
        ))}

        {/* Deep Overhanging Timber Soffit Roof */}
        <mesh position={[0, 5.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[11.8, 0.4, 3.5]} />
          <meshStandardMaterial {...teakProps} />
        </mesh>
        <mesh position={[0, 5.7, 0]} castShadow>
          <boxGeometry args={[12.4, 0.26, 4.0]} />
          <meshStandardMaterial color="#2E302C" roughness={0.8} />
        </mesh>

        {/* Understated Engraved Resort Name Sign */}
        <mesh position={[0, 4.78, 0.82]} castShadow>
          <boxGeometry args={[5.4, 1.15, 0.12]} />
          <meshStandardMaterial map={textures.sign} roughness={0.55} metalness={0.18} />
        </mesh>

        {/* Left Hinged Spaced-Slat Teak Door */}
        <group ref={leftGateRef} position={[-3.08, 0, 0]}>
          <group position={[1.52, 2.2, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.04, 4.4, 0.14]} />
              <meshStandardMaterial {...teakProps} />
            </mesh>
            {[-1.1, -0.55, 0, 0.55, 1.1].map((sx) => (
              <mesh key={sx} position={[sx, 0, 0.085]}>
                <boxGeometry args={[0.14, 4.2, 0.04]} />
                <meshStandardMaterial color="#4D3726" roughness={0.74} />
              </mesh>
            ))}
            <mesh position={[1.22, -0.1, 0.14]}>
              <cylinderGeometry args={[0.022, 0.022, 1.45, 12]} />
              <meshStandardMaterial {...brassProps} />
            </mesh>
          </group>
        </group>

        {/* Right Hinged Spaced-Slat Teak Door */}
        <group ref={rightGateRef} position={[3.08, 0, 0]}>
          <group position={[-1.52, 2.2, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.04, 4.4, 0.14]} />
              <meshStandardMaterial {...teakProps} />
            </mesh>
            {[-1.1, -0.55, 0, 0.55, 1.1].map((sx) => (
              <mesh key={sx} position={[sx, 0, 0.085]}>
                <boxGeometry args={[0.14, 4.2, 0.04]} />
                <meshStandardMaterial color="#4D3726" roughness={0.74} />
              </mesh>
            ))}
            <mesh position={[-1.22, -0.1, 0.14]}>
              <cylinderGeometry args={[0.022, 0.022, 1.45, 12]} />
              <meshStandardMaterial {...brassProps} />
            </mesh>
          </group>
        </group>
      </group>

      {/* =================================================================
          MAIN ARCHITECTURAL BUILDING (x: -15..+15, z: -19..-3)
         ================================================================= */}
      <group name="main-resort-pavilion">
        <mesh position={[0, 0.1, -11]} receiveShadow>
          <boxGeometry args={[30.6, 0.2, 16.8]} />
          <meshStandardMaterial {...marbleProps} />
        </mesh>

        {/* South Facade Walls */}
        <mesh position={[-9.1, 2.4, -3]} castShadow receiveShadow>
          <boxGeometry args={[11.8, 4.6, 0.45]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[9.1, 2.4, -3]} castShadow receiveShadow>
          <boxGeometry args={[11.8, 4.6, 0.45]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        {[-12.6, -11.4, -10.2, 10.2, 11.4, 12.6].map((lx) => (
          <mesh key={lx} position={[lx, 2.4, -2.65]} castShadow>
            <boxGeometry args={[0.13, 4.5, 0.32]} />
            <meshStandardMaterial {...teakProps} />
          </mesh>
        ))}

        {/* East / West Outer Walls */}
        <mesh position={[-14.8, 2.4, -11]} castShadow receiveShadow>
          <boxGeometry args={[0.45, 4.6, 16.4]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[14.8, 2.4, -11]} castShadow receiveShadow>
          <boxGeometry args={[0.45, 4.6, 16.4]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>

        {/* Interior Partitions (clear open portals) */}
        <mesh position={[4.5, 2.4, -5.4]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 4.6, 4.8]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[-4.5, 2.4, -7.1]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 4.6, 8.2]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>

        {/* North Facade Glass Curtain Wall & Slender Dark-Bronze Mullions */}
        <mesh position={[-13.2, 2.4, -19]} castShadow>
          <boxGeometry args={[3.2, 4.6, 0.4]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[-5.4, 2.4, -19]} castShadow>
          <boxGeometry args={[1.4, 4.6, 0.4]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[14.0, 2.4, -19]} castShadow>
          <boxGeometry args={[1.6, 4.6, 0.4]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[4.2, 2.4, -19]}>
          <boxGeometry args={[17.8, 4.4, 0.06]} />
          <meshPhysicalMaterial {...glassProps} />
        </mesh>
        {[-4.5, -1.5, 1.5, 4.5, 7.8, 11.0].map((mx) => (
          <mesh key={mx} position={[mx, 2.4, -19]}>
            <boxGeometry args={[0.07, 4.5, 0.14]} />
            <meshStandardMaterial {...bronzeProps} />
          </mesh>
        ))}

        {/* Spa Sliding Glass Doors */}
        <group ref={poolDoorLeftRef} position={[-10.5, 2.35, -18.96]}>
          <mesh><boxGeometry args={[2.55, 4.35, 0.06]} /><meshPhysicalMaterial {...glassProps} /></mesh>
          <mesh position={[1.25, 0, 0]}><boxGeometry args={[0.06, 4.38, 0.1]} /><meshStandardMaterial {...bronzeProps} /></mesh>
        </group>
        <group ref={poolDoorRightRef} position={[-7.9, 2.35, -18.96]}>
          <mesh><boxGeometry args={[2.55, 4.35, 0.06]} /><meshPhysicalMaterial {...glassProps} /></mesh>
          <mesh position={[-1.25, 0, 0]}><boxGeometry args={[0.06, 4.38, 0.1]} /><meshStandardMaterial {...bronzeProps} /></mesh>
        </group>

        {/* Flat Architectural Timber Roof Soffits & Dark Fascia */}
        <mesh position={[-9.8, 4.75, -11]} castShadow receiveShadow>
          <boxGeometry args={[11.4, 0.34, 18.8]} />
          <meshStandardMaterial {...teakProps} />
        </mesh>
        <mesh position={[9.8, 4.75, -11]} castShadow receiveShadow>
          <boxGeometry args={[11.4, 0.34, 18.8]} />
          <meshStandardMaterial {...teakProps} />
        </mesh>
        <mesh position={[-9.8, 5.05, -11]} castShadow>
          <boxGeometry args={[12.2, 0.28, 19.6]} />
          <meshStandardMaterial color="#2E302C" roughness={0.82} />
        </mesh>
        <mesh position={[9.8, 5.05, -11]} castShadow>
          <boxGeometry args={[12.2, 0.28, 19.6]} />
          <meshStandardMaterial color="#2E302C" roughness={0.82} />
        </mesh>

        {/* Double-Height Grand Lobby Crown & Beams */}
        <mesh position={[0, 6.2, -3]} castShadow>
          <boxGeometry args={[9.8, 2.8, 0.36]} />
          <meshStandardMaterial {...limestoneProps} />
        </mesh>
        <mesh position={[0, 7.72, -11]} castShadow receiveShadow>
          <boxGeometry args={[11.2, 0.4, 19.2]} />
          <meshStandardMaterial {...teakProps} />
        </mesh>
        <mesh position={[0, 8.05, -11]} castShadow>
          <boxGeometry args={[12.0, 0.32, 20.0]} />
          <meshStandardMaterial color="#2E302C" roughness={0.82} />
        </mesh>
        {[-16.5, -13.8, -11.0, -8.2, -5.5].map((bz) => (
          <mesh key={bz} position={[0, 7.36, bz]}>
            <boxGeometry args={[8.9, 0.26, 0.22]} />
            <meshStandardMaterial {...teakProps} />
          </mesh>
        ))}

        {/* =================================================================
            SCENE 03: GRAND LOBBY INTERIOR
           ================================================================= */}
        <group name="grand-lobby-interior">
          <pointLight
            ref={(el) => { warmLightRefs.current[0] = el; }}
            position={[0, 5.6, -10.5]}
            color="#FBE8CB"
            intensity={7}
            distance={18}
            decay={2}
          />
          {/* Woven Wool Lobby Area Rug */}
          <mesh position={[0, 0.21, -10.5]} receiveShadow>
            <boxGeometry args={[6.8, 0.025, 5.6]} />
            <meshStandardMaterial map={textures.linen} color="#DCD4C7" roughness={0.96} />
          </mesh>

          {/* Satin Brushed Brass Chandelier Rings (pure PBR reflection, zero neon glow!) */}
          {[[0, 5.2, -10.2, 1.3], [0, 4.45, -10.2, 0.9], [0, 3.85, -10.2, 0.52]].map(([px, py, pz, r], i) => (
            <mesh key={i} position={[px, py, pz]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[r, 0.028, 14, 52]} />
              <meshStandardMaterial {...brassProps} />
            </mesh>
          ))}

          {/* Travertine Plinth Coffee Table + Ceramic Vessel & Art Books */}
          <mesh position={[0, 0.41, -10.5]} castShadow receiveShadow>
            <cylinderGeometry args={[1.3, 1.18, 0.4, 36]} />
            <meshStandardMaterial {...limestoneProps} />
          </mesh>
          <mesh position={[0.18, 0.85, -10.4]} castShadow>
            <cylinderGeometry args={[0.12, 0.22, 0.48, 20]} />
            <meshStandardMaterial color="#E6DFD3" roughness={0.55} />
          </mesh>
          <mesh position={[-0.36, 0.64, -10.65]} rotation={[0, 0.25, 0]} castShadow>
            <boxGeometry args={[0.52, 0.06, 0.38]} />
            <meshStandardMaterial color="#D8CFC0" roughness={0.8} />
          </mesh>

          {/* Sculpted Sofas with Slim Timber Legs & Cushions */}
          {[-2.45, 2.45].map((sx, idx) => (
            <group
              key={sx}
              position={[sx, 0.2, -10.5]}
              rotation={[0, idx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
            >
              <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.8, 0.36, 0.95]} />
                <meshStandardMaterial map={textures.linen} color="#EFEAE0" roughness={0.94} />
              </mesh>
              <mesh position={[0, 0.62, -0.34]} castShadow>
                <boxGeometry args={[2.8, 0.44, 0.28]} />
                <meshStandardMaterial map={textures.linen} color="#E9E2D6" roughness={0.94} />
              </mesh>
              <mesh position={[-1.0, 0.56, -0.1]} rotation={[0.12, 0.25, 0]}>
                <boxGeometry args={[0.45, 0.34, 0.14]} />
                <meshStandardMaterial color="#7B826E" roughness={0.92} />
              </mesh>
            </group>
          ))}

          {/* Framed Minimalist Relief Canvas on Partition Wall */}
          <mesh position={[-4.32, 2.25, -5.6]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[1.6, 2.0]} />
            <meshStandardMaterial map={textures.art} roughness={0.88} />
          </mesh>
        </group>

        {/* =================================================================
            SCENE 04: LUXURY GUEST SUITE (x: +4.5..+14.5)
           ================================================================= */}
        <group name="luxury-guest-suite">
          <pointLight
            ref={(el) => { warmLightRefs.current[1] = el; }}
            position={[9.8, 3.6, -11.5]}
            color="#FAE6C8"
            intensity={6.5}
            distance={14}
            decay={2}
          />
          <mesh position={[9.8, 0.21, -11.5]} receiveShadow>
            <boxGeometry args={[7.4, 0.025, 7.2]} />
            <meshStandardMaterial map={textures.linen} color="#DDD5C6" roughness={0.96} />
          </mesh>

          {/* Fluted Timber Headboard Feature Wall */}
          <mesh position={[14.32, 2.1, -11.5]} castShadow receiveShadow>
            <boxGeometry args={[0.16, 3.9, 6.4]} />
            <meshStandardMaterial {...teakProps} />
          </mesh>

          {/* Luxury King-Size Bed */}
          <group position={[11.8, 0.2, -11.5]}>
            <mesh position={[0, 0.21, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.4, 0.42, 3.1]} />
              <meshStandardMaterial {...teakProps} />
            </mesh>
            <mesh position={[-0.08, 0.56, 0]} castShadow receiveShadow>
              <boxGeometry args={[3.05, 0.32, 2.75]} />
              <meshStandardMaterial map={textures.linen} color="#F4F0E8" roughness={0.92} />
            </mesh>
            <mesh position={[-1.02, 0.74, 0]} castShadow>
              <boxGeometry args={[0.92, 0.05, 2.78]} />
              <meshStandardMaterial color="#8A8F7C" roughness={0.94} />
            </mesh>
            {[-0.68, 0.68].map((pz) => (
              <mesh key={pz} position={[1.05, 0.84, pz]} castShadow>
                <boxGeometry args={[0.6, 0.22, 1.05]} />
                <meshStandardMaterial color="#F8F5EE" roughness={0.92} />
              </mesh>
            ))}
            {/* Nightstands with Linen Drum-Shade Table Lamps */}
            {[-1.95, 1.95].map((nz) => (
              <group key={nz} position={[1.1, 0, nz]}>
                <mesh position={[0, 0.28, 0]} castShadow>
                  <boxGeometry args={[0.6, 0.56, 0.6]} />
                  <meshStandardMaterial {...teakProps} />
                </mesh>
                <mesh position={[0, 0.68, 0]}>
                  <cylinderGeometry args={[0.08, 0.12, 0.24, 16]} />
                  <meshStandardMaterial color="#D6CFC2" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0.9, 0]}>
                  <cylinderGeometry args={[0.18, 0.22, 0.26, 20]} />
                  <meshStandardMaterial color="#F5EDE0" emissive="#F2D2A0" emissiveIntensity={0.42} roughness={0.9} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Lounge Armchair + Travertine Side Table */}
          <mesh position={[7.4, 0.52, -15.0]} castShadow receiveShadow>
            <boxGeometry args={[1.0, 0.62, 0.96]} />
            <meshStandardMaterial map={textures.linen} color="#ECE6DA" roughness={0.94} />
          </mesh>
          <mesh position={[8.6, 0.44, -15.0]} castShadow>
            <cylinderGeometry args={[0.4, 0.36, 0.48, 24]} />
            <meshStandardMaterial {...marbleProps} />
          </mesh>

          {/* Sheer Ivory Linen Curtains */}
          {[5.8, 13.0].map((cx, i) => (
            <mesh key={cx} ref={(el) => { curtainRefs.current[i] = el; }} position={[cx, 2.4, -18.3]}>
              <planeGeometry args={[1.5, 4.4, 4, 8]} />
              <meshStandardMaterial color="#F2EDE3" transparent opacity={0.78} roughness={0.96} side={THREE.DoubleSide} />
            </mesh>
          ))}
        </group>

        {/* =================================================================
            SCENE 05: SPA & LUXURY BATHROOM (x: -14.5..-4.5)
           ================================================================= */}
        <group name="spa-luxury-bathroom">
          <pointLight
            ref={(el) => { warmLightRefs.current[2] = el; }}
            position={[-9.8, 3.6, -11.5]}
            color="#FBE6C9"
            intensity={6.5}
            distance={14}
            decay={2}
          />
          <mesh position={[-9.8, 0.28, -12.6]} receiveShadow castShadow>
            <boxGeometry args={[3.9, 0.16, 4.3]} />
            <meshStandardMaterial {...limestoneProps} />
          </mesh>

          {/* True Hollowed Sculptural Stone Bathtub (LatheGeometry!) */}
          <group position={[-9.8, 0.36, -12.6]}>
            <mesh geometry={tubGeo} scale={[0.8, 1, 1.32]} castShadow receiveShadow>
              <meshStandardMaterial color="#EDE8DE" roughness={0.36} metalness={0.02} side={THREE.DoubleSide} />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.56, 0]} scale={[0.64, 1.08, 1]} material={tubWaterMat}>
              <circleGeometry args={[0.92, 32]} />
            </mesh>
            {/* Floor-Mounted Brushed Brass Filler */}
            <group position={[0.92, 0, 0]}>
              <mesh position={[0, 0.52, 0]} castShadow>
                <cylinderGeometry args={[0.028, 0.042, 1.04, 16]} />
                <meshStandardMaterial {...brassProps} />
              </mesh>
              <mesh position={[-0.18, 0.96, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.022, 0.022, 0.36, 14]} />
                <meshStandardMaterial {...brassProps} />
              </mesh>
            </group>
            {/* Teak Bath Stool with Rolled Organic Towels */}
            <group position={[-1.2, 0, 0.65]}>
              <mesh position={[0, 0.24, 0]} castShadow>
                <boxGeometry args={[0.68, 0.44, 0.44]} />
                <meshStandardMaterial {...teakProps} />
              </mesh>
              <mesh position={[0, 0.52, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.085, 0.085, 0.46, 14]} />
                <meshStandardMaterial color="#F2ECE2" roughness={0.94} />
              </mesh>
            </group>
          </group>

          {/* Glass-Partitioned Walk-In Rain Shower with Stone Bench */}
          <group position={[-12.8, 0.2, -9.2]}>
            <mesh position={[0, 2.1, 1.6]}>
              <boxGeometry args={[3.2, 4.0, 0.05]} />
              <meshPhysicalMaterial {...glassProps} />
            </mesh>
            <mesh position={[-1.55, 0.24, -0.4]} castShadow receiveShadow>
              <boxGeometry args={[0.65, 0.48, 2.4]} />
              <meshStandardMaterial {...limestoneProps} />
            </mesh>
            <mesh position={[-0.4, 3.65, 0]}>
              <cylinderGeometry args={[0.26, 0.26, 0.04, 24]} />
              <meshStandardMaterial {...brassProps} />
            </mesh>
          </group>

          {/* Double Marble Vanity + Twin Brass Faucets + Subtle Halo Mirrors */}
          <group position={[-9.8, 0.2, -5.2]}>
            <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
              <boxGeometry args={[4.6, 0.3, 0.85]} />
              <meshStandardMaterial {...marbleProps} />
            </mesh>
            {[-1.15, 1.15].map((mx) => (
              <group key={mx} position={[mx, 0, 0]}>
                <mesh position={[0, 0.89, 0.05]}>
                  <cylinderGeometry args={[0.28, 0.24, 0.08, 24]} />
                  <meshStandardMaterial color="#E6E0D6" roughness={0.35} />
                </mesh>
                <mesh position={[0, 1.0, -0.22]}>
                  <cylinderGeometry args={[0.018, 0.022, 0.26, 12]} />
                  <meshStandardMaterial {...brassProps} />
                </mesh>
                <mesh position={[0, 1.78, -0.32]}>
                  <torusGeometry args={[0.56, 0.02, 12, 36]} />
                  <meshStandardMaterial color="#F7ECD6" emissive="#E6C994" emissiveIntensity={0.48} />
                </mesh>
                <mesh position={[0, 1.78, -0.33]}>
                  <circleGeometry args={[0.54, 32]} />
                  <meshStandardMaterial color="#D4D2CC" metalness={0.92} roughness={0.07} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Subtle Warm Spa Candles */}
          {[[-11.1, 0.36, -11.4], [-8.5, 0.36, -13.9]].map(([cx, cy, cz], i) => (
            <group key={i} position={[cx, cy, cz]}>
              <mesh position={[0, 0.14, 0]}>
                <cylinderGeometry args={[0.055, 0.06, 0.28, 12]} />
                <meshStandardMaterial color="#F2EADF" roughness={0.75} />
              </mesh>
              <mesh position={[0, 0.31, 0]}>
                <sphereGeometry args={[0.032, 10, 10]} />
                <meshStandardMaterial
                  ref={(el) => { candleFlameRefs.current[i] = el; }}
                  color="#FFF1D0"
                  emissive="#E8B268"
                  emissiveIntensity={1.0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* =================================================================
          SCENE 06: INFINITY SWIMMING POOL & SLATE TERRACE
         ================================================================= */}
      <group name="infinity-pool-sanctuary">
        <mesh position={[0, 0.08, -26.8]} receiveShadow>
          <boxGeometry args={[33, 0.16, 15.8]} />
          <meshStandardMaterial
            map={textures.slate}
            bumpMap={textures.slateBump}
            bumpScale={0.015}
            roughness={0.74}
          />
        </mesh>

        <mesh position={[0, 0.1, -26.8]} receiveShadow>
          <boxGeometry args={[26.4, 0.2, 11.2]} />
          <meshStandardMaterial color="#1F3435" roughness={0.5} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.22, -26.8]} material={poolWaterMat}>
          <planeGeometry args={[25.8, 10.6, 36, 18]} />
        </mesh>

        {/* Natural Stone Pool Entry Steps */}
        {[-12.3, -11.75].map((sx, i) => (
          <mesh key={sx} position={[sx, 0.14 - i * 0.03, -24.5]} receiveShadow>
            <boxGeometry args={[0.55, 0.12, 3.2]} />
            <meshStandardMaterial {...limestoneProps} />
          </mesh>
        ))}

        {/* Loungers, Side Tables & Natural Canvas Market Parasols */}
        {[-14.2, 14.2].map((lx, sideIdx) => (
          <group key={lx}>
            {[-23.8, -26.8, -29.8].map((lz) => (
              <group
                key={`${lx}-${lz}`}
                position={[lx, 0.16, lz]}
                rotation={[0, sideIdx === 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
              >
                <mesh position={[0, 0.22, 0]} castShadow>
                  <boxGeometry args={[0.92, 0.18, 2.08]} />
                  <meshStandardMaterial {...teakProps} />
                </mesh>
                <mesh position={[0, 0.36, 0.15]} castShadow>
                  <boxGeometry args={[0.82, 0.11, 1.56]} />
                  <meshStandardMaterial map={textures.linen} color="#F2EDE3" roughness={0.92} />
                </mesh>
                <mesh position={[0, 0.56, -0.74]} rotation={[0.48, 0, 0]} castShadow>
                  <boxGeometry args={[0.82, 0.11, 0.62]} />
                  <meshStandardMaterial map={textures.linen} color="#F2EDE3" roughness={0.92} />
                </mesh>
              </group>
            ))}
            {/* Side Table + Natural Canvas Parasol */}
            <mesh position={[lx, 0.38, -25.3]} castShadow>
              <cylinderGeometry args={[0.3, 0.26, 0.44, 16]} />
              <meshStandardMaterial {...teakProps} />
            </mesh>
            <group position={[lx, 0.16, -28.3]}>
              <mesh position={[0, 1.35, 0]} castShadow>
                <cylinderGeometry args={[0.04, 0.05, 2.7, 10]} />
                <meshStandardMaterial {...teakProps} />
              </mesh>
              <mesh position={[0, 2.65, 0]} castShadow>
                <coneGeometry args={[1.65, 0.58, 12]} />
                <meshStandardMaterial color="#EAE2D3" roughness={0.94} />
              </mesh>
            </group>
          </group>
        ))}
      </group>
    </group>
  );
}
