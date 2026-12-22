import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function rand(seed) {
  const x = Math.sin(seed * 91.7 + 147.3) * 43758.5453123;
  return x - Math.floor(x);
}

// Exclusion zone keeps trees completely off the resort buildings, driveway, pool, and camera sightlines
function isClearZone(x, z) {
  // Approach road & grand entrance corridor
  if (Math.abs(x) < 7.8 && z > 18 && z < 64) return true;
  // Courtyard & building footprint + pool & deck
  if (Math.abs(x) < 23 && z > -42 && z < 23) return true;
  // Extra camera breathing room around final aerial pullback
  if (Math.abs(x) < 16 && z <= -42 && z > -58) return true;
  // Aerial intro sightline corridor
  if (x > 2 && x < 42 && z > 36 && z < 64) return true;
  return false;
}

export default function JungleEnvironment({ textures, pondWaterMat, rigRef }) {
  const trunkRef = useRef(null);
  const canopyBottomRef = useRef(null);
  const canopyTopRef = useRef(null);
  const palmTrunkRef = useRef(null);
  const palmCrownRef = useRef(null);
  const bushRef = useRef(null);
  const lanternGlowRef = useRef([]);

  // Precompute deterministic tree, palm, bush, and mountain placements
  const { broadleafTrees, palms, bushes, mountains, lanterns } = useMemo(() => {
    const trees = [];
    let seed = 1;
    while (trees.length < 230 && seed < 2600) {
      seed++;
      const angle = rand(seed * 1.1) * Math.PI * 2;
      const radius = 22 + Math.pow(rand(seed * 2.3), 0.72) * 90;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius - 4;
      if (isClearZone(x, z)) continue;
      const scale = 0.85 + rand(seed * 3.7) * 1.25;
      const tone = rand(seed * 5.1);
      trees.push({ x, z, scale, rotY: rand(seed * 7.3) * Math.PI * 2, tone });
    }

    const palmList = [];
    // Intentional curated courtyard & driveway palms framing sightlines
    const curatedPalms = [
      [-6.8, 30], [6.8, 30], [-7.2, 20], [7.2, 20],
      [-8.5, 11], [8.5, 11], [-17.5, -2], [17.5, -2],
      [-18.5, -16], [18.5, -16], [-17.5, -26], [18.2, -26],
      [-14.5, -34], [14.5, -34], [-9.2, 36], [9.5, 36],
    ];
    curatedPalms.forEach(([x, z], i) => {
      palmList.push({
        x,
        z,
        scale: 0.95 + rand(i * 13.3) * 0.4,
        rotY: rand(i * 5.7) * Math.PI * 2,
        lean: (rand(i * 9.1) - 0.5) * 0.16,
      });
    });

    // Scatter outer jungle palms
    for (let i = 0; i < 42; i++) {
      const a = rand(500 + i * 3.1) * Math.PI * 2;
      const r = 24 + rand(600 + i * 4.3) * 48;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r - 4;
      if (isClearZone(x, z)) continue;
      palmList.push({
        x,
        z,
        scale: 0.9 + rand(700 + i * 2.1) * 0.65,
        rotY: rand(800 + i * 6.3) * Math.PI * 2,
        lean: (rand(900 + i * 1.9) - 0.5) * 0.2,
      });
    }

    const bushList = [];
    for (let i = 0; i < 110; i++) {
      const a = rand(1100 + i * 2.9) * Math.PI * 2;
      const r = 18 + rand(1200 + i * 5.3) * 58;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r - 4;
      if (isClearZone(x, z)) continue;
      bushList.push({
        x,
        z,
        scale: 0.7 + rand(1300 + i * 4.1) * 1.15,
        rotY: rand(1400 + i * 1.7) * Math.PI * 2,
      });
    }

    // Ring of distant stylized tropical mountain peaks
    const mtnList = [];
    const peakCount = 16;
    for (let i = 0; i < peakCount; i++) {
      const a = (i / peakCount) * Math.PI * 2 + 0.12;
      const dist = 128 + rand(2000 + i * 7.1) * 38;
      mtnList.push({
        x: Math.cos(a) * dist,
        z: Math.sin(a) * dist - 8,
        height: 38 + rand(2100 + i * 3.9) * 44,
        radius: 36 + rand(2200 + i * 5.5) * 24,
        rotY: rand(2300 + i * 2.3) * Math.PI,
        color: i % 2 === 0 ? '#2D4D3D' : '#355846',
      });
    }

    // Warm pathway stone lanterns along driveway & courtyard
    const lanternList = [
      [-4.2, 31], [4.2, 31],
      [-4.2, 20.5], [4.2, 20.5],
      [-4.2, 14.5], [4.2, 14.5],
      [-4.2, 8.5], [4.2, 8.5],
      [-4.2, 2.5], [4.2, 2.5],
    ];

    return {
      broadleafTrees: trees,
      palms: palmList,
      bushes: bushList,
      mountains: mtnList,
      lanterns: lanternList,
    };
  }, []);

  // Populate instanced matrices & natural stylized green variation
  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const greens = ['#2C5E3B', '#386E42', '#477E49', '#254F32', '#528A4C'];

    broadleafTrees.forEach((t, i) => {
      // Trunk
      dummy.position.set(t.x, 2.4 * t.scale, t.z);
      dummy.rotation.set(0, t.rotY, 0);
      dummy.scale.set(t.scale * 0.9, t.scale, t.scale * 0.9);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      // Lower lush stylized dome
      dummy.position.set(t.x, 5.4 * t.scale, t.z);
      dummy.rotation.set(0, t.rotY, 0);
      dummy.scale.set(t.scale * 1.15, t.scale * 0.88, t.scale * 1.15);
      dummy.updateMatrix();
      canopyBottomRef.current?.setMatrixAt(i, dummy.matrix);
      color.set(greens[Math.floor(t.tone * greens.length) % greens.length]);
      canopyBottomRef.current?.setColorAt(i, color);

      // Upper offset crown tuft
      dummy.position.set(
        t.x + Math.cos(t.rotY) * 0.7 * t.scale,
        7.0 * t.scale,
        t.z + Math.sin(t.rotY) * 0.7 * t.scale
      );
      dummy.scale.set(t.scale * 0.82, t.scale * 0.72, t.scale * 0.82);
      dummy.updateMatrix();
      canopyTopRef.current?.setMatrixAt(i, dummy.matrix);
      color.set(greens[(Math.floor(t.tone * greens.length) + 1) % greens.length]).offsetHSL(0.01, 0.02, 0.05);
      canopyTopRef.current?.setColorAt(i, color);
    });

    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (canopyBottomRef.current) {
      canopyBottomRef.current.instanceMatrix.needsUpdate = true;
      if (canopyBottomRef.current.instanceColor) canopyBottomRef.current.instanceColor.needsUpdate = true;
    }
    if (canopyTopRef.current) {
      canopyTopRef.current.instanceMatrix.needsUpdate = true;
      if (canopyTopRef.current.instanceColor) canopyTopRef.current.instanceColor.needsUpdate = true;
    }

    // Palms
    palms.forEach((p, i) => {
      dummy.position.set(p.x, 4.1 * p.scale, p.z);
      dummy.rotation.set(p.lean * 0.5, p.rotY, p.lean);
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      palmTrunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(
        p.x - Math.sin(p.lean) * 4.2 * p.scale,
        8.2 * p.scale,
        p.z + Math.sin(p.lean * 0.5) * 4.2 * p.scale
      );
      dummy.rotation.set(0, p.rotY, 0);
      dummy.scale.set(p.scale * 1.25, p.scale * 0.36, p.scale * 1.25);
      dummy.updateMatrix();
      palmCrownRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (palmTrunkRef.current) palmTrunkRef.current.instanceMatrix.needsUpdate = true;
    if (palmCrownRef.current) palmCrownRef.current.instanceMatrix.needsUpdate = true;

    // Understory bushes
    bushes.forEach((b, i) => {
      dummy.position.set(b.x, 0.65 * b.scale, b.z);
      dummy.rotation.set(0, b.rotY, 0);
      dummy.scale.set(b.scale * 1.2, b.scale * 0.72, b.scale * 1.1);
      dummy.updateMatrix();
      bushRef.current?.setMatrixAt(i, dummy.matrix);
    });
    if (bushRef.current) bushRef.current.instanceMatrix.needsUpdate = true;
  }, [broadleafTrees, palms, bushes]);

  // Subtle living warm lantern pulse tied to sunset timeOfDay
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const tod = rigRef.current.timeOfDay;
    const baseIntensity = 0.7 + tod * 2.2;
    lanternGlowRef.current.forEach((mat, i) => {
      if (!mat) return;
      mat.emissiveIntensity = baseIntensity + Math.sin(t * 2.1 + i * 1.7) * 0.14;
    });
  });

  return (
    <group name="jungle-environment">
      {/* Main Ground Valley Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[360, 360]} />
        <meshStandardMaterial
          map={textures.ground}
          roughness={0.92}
          metalness={0.02}
          color="#6A8C5E"
        />
      </mesh>

      {/* Subtle North Valley Drop-off Shelf so Infinity Pool overhangs misty hills */}
      <mesh position={[0, -2.5, -56]} receiveShadow>
        <boxGeometry args={[180, 5, 42]} />
        <meshStandardMaterial color="#2E4C35" roughness={0.95} />
      </mesh>

      {/* Sculpted Distant Mountain Ring */}
      {mountains.map((m, idx) => (
        <mesh
          key={idx}
          position={[m.x, m.height * 0.44 - 2, m.z]}
          rotation={[0, m.rotY, 0]}
        >
          <coneGeometry args={[m.radius, m.height, 7]} />
          <meshStandardMaterial color={m.color} roughness={0.96} flatShading />
        </mesh>
      ))}

      {/* Instanced Broadleaf Jungle Trees */}
      <instancedMesh
        ref={trunkRef}
        args={[null, null, broadleafTrees.length]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.32, 0.56, 5.2, 6]} />
        <meshStandardMaterial color="#5E4632" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={canopyBottomRef}
        args={[null, null, broadleafTrees.length]}
        castShadow
        receiveShadow
      >
        <dodecahedronGeometry args={[3.1, 1]} />
        <meshStandardMaterial roughness={0.78} flatShading />
      </instancedMesh>
      <instancedMesh
        ref={canopyTopRef}
        args={[null, null, broadleafTrees.length]}
        castShadow
      >
        <dodecahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial roughness={0.76} flatShading />
      </instancedMesh>

      {/* Instanced Stylized Tropical Palms */}
      <instancedMesh
        ref={palmTrunkRef}
        args={[null, null, palms.length]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.16, 0.3, 8.4, 7]} />
        <meshStandardMaterial color="#7B6247" roughness={0.88} />
      </instancedMesh>
      <instancedMesh
        ref={palmCrownRef}
        args={[null, null, palms.length]}
        castShadow
      >
        <icosahedronGeometry args={[2.45, 1]} />
        <meshStandardMaterial color="#4A8048" roughness={0.74} flatShading />
      </instancedMesh>

      {/* Instanced Lush Tropical Shrubs */}
      <instancedMesh ref={bushRef} args={[null, null, bushes.length]} receiveShadow>
        <dodecahedronGeometry args={[1.45, 0]} />
        <meshStandardMaterial color="#3A6B3F" roughness={0.86} flatShading />
      </instancedMesh>

      {/* Approach Limestone Road (z: 24 -> 58) */}
      <mesh position={[0, 0.04, 41]} receiveShadow>
        <boxGeometry args={[6.8, 0.08, 34]} />
        <meshStandardMaterial map={textures.basalt} color="#8E8778" roughness={0.88} />
      </mesh>
      {/* Stone Road Borders */}
      <mesh position={[-3.65, 0.12, 41]} receiveShadow>
        <boxGeometry args={[0.5, 0.24, 34]} />
        <meshStandardMaterial color="#CFC5B2" roughness={0.86} />
      </mesh>
      <mesh position={[3.65, 0.12, 41]} receiveShadow>
        <boxGeometry args={[0.5, 0.24, 34]} />
        <meshStandardMaterial color="#CFC5B2" roughness={0.86} />
      </mesh>

      {/* Arrival Courtyard Driveway (z: -2 -> 24) */}
      <mesh position={[0, 0.05, 11]} receiveShadow>
        <boxGeometry args={[7.4, 0.1, 26]} />
        <meshStandardMaterial map={textures.limestone} color="#DFD6C5" roughness={0.84} />
      </mesh>
      {/* Wide Courtyard Terrace Apron in front of Building */}
      <mesh position={[0, 0.06, 2.5]} receiveShadow>
        <boxGeometry args={[32, 0.12, 9.5]} />
        <meshStandardMaterial map={textures.limestone} color="#E6DDCF" roughness={0.82} />
      </mesh>

      {/* Twin Reflecting Lotus Basins flanking the Driveway */}
      {[-9.2, 9.2].map((bx) => (
        <group key={bx} position={[bx, 0, 12]}>
          {/* Coping frame */}
          <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.4, 0.36, 11.2]} />
            <meshStandardMaterial map={textures.basalt} color="#585B55" roughness={0.82} />
          </mesh>
          {/* Water Surface */}
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, 0.37, 0]}
            material={pondWaterMat}
          >
            <planeGeometry args={[7.4, 10.2, 16, 16]} />
          </mesh>
          {/* Stylized Floating Lotus Pads */}
          {[[-1.8, -2.2], [1.4, -0.8], [-0.9, 2.4], [2.1, 3.0]].map(([lx, lz], i) => (
            <group key={i} position={[lx, 0.4, lz]}>
              <mesh rotation={[-Math.PI / 2, 0, i]}>
                <circleGeometry args={[0.52, 10]} />
                <meshStandardMaterial color="#3E7344" roughness={0.75} />
              </mesh>
              {i % 2 === 0 && (
                <mesh position={[0, 0.09, 0]}>
                  <octahedronGeometry args={[0.16, 0]} />
                  <meshStandardMaterial color="#F7E5E2" roughness={0.5} />
                </mesh>
              )}
            </group>
          ))}
        </group>
      ))}

      {/* Sculpted Outdoor Courtyard Bench Seating */}
      {[-8.8, 8.8].map((sx) => (
        <group key={sx} position={[sx, 0.12, 3.2]}>
          <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 0.42, 1.1]} />
            <meshStandardMaterial map={textures.teak} roughness={0.72} />
          </mesh>
          <mesh position={[0, 0.56, 0]} castShadow>
            <boxGeometry args={[3.0, 0.22, 0.92]} />
            <meshStandardMaterial map={textures.linen} color="#F2ECE0" roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* Warm Stone Pathway Lanterns */}
      {lanterns.map(([lx, lz], idx) => (
        <group key={idx} position={[lx, 0.12, lz]}>
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.42, 0.7, 0.42]} />
            <meshStandardMaterial map={textures.basalt} color="#63635C" roughness={0.86} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[0.28, 0.34, 0.28]} />
            <meshStandardMaterial
              ref={(el) => {
                lanternGlowRef.current[idx] = el;
              }}
              color="#FFE2AD"
              emissive="#FFB95E"
              emissiveIntensity={1.2}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, 1.1, 0]} castShadow>
            <coneGeometry args={[0.38, 0.22, 4]} />
            <meshStandardMaterial color="#4C4F4A" roughness={0.82} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
