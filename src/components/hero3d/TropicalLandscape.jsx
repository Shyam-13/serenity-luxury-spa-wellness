import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

function isClear(x, z) {
  if (Math.abs(x) < 6.8 && z > 12 && z < 66) return true;
  if (Math.abs(x) < 20.5 && z > -38 && z < 16) return true;
  if (Math.abs(x) < 16 && z <= -38 && z > -58) return true;
  if (x > 2 && x < 34 && z > 34 && z < 62) return true;
  return false;
}

// Natural Curved Tropical Palm with organic gentle sway
function RealisticPalm({ position, scale = 1, rotY = 0, lean = 0.8, frondGeo, trunkGeo, textures }) {
  const crownRef = useRef(null);

  useFrame(({ clock }) => {
    if (!crownRef.current) return;
    const t = clock.getElapsedTime();
    crownRef.current.rotation.z = Math.sin(t * 0.6 + position[0] * 0.3) * 0.018;
    crownRef.current.rotation.x = Math.cos(t * 0.48 + position[2] * 0.25) * 0.014;
  });

  const frondCount = 10;
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      <mesh geometry={trunkGeo} castShadow receiveShadow>
        <meshStandardMaterial color="#5E4D3E" roughness={0.95} />
      </mesh>
      <group ref={crownRef} position={[lean, 8.8, 0]}>
        {Array.from({ length: frondCount }, (_, i) => {
          const ang = (i / frondCount) * Math.PI * 2 + (i % 2) * 0.14;
          const droop = i % 3 === 0 ? 0.6 : 0.36;
          return (
            <mesh key={i} geometry={frondGeo} rotation={[droop, ang, 0]} castShadow>
              <meshStandardMaterial
                map={textures.frondTex}
                alphaTest={0.36}
                side={THREE.DoubleSide}
                roughness={0.84}
                color={i % 2 === 0 ? '#7D8E70' : '#6A7B5E'}
              />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// Layered Alpha-Cutout Rainforest Tree (muted natural olive-forest tones)
function CanopyTree({ position, scale = 1, rotY = 0, textures }) {
  return (
    <group position={position} rotation={[0, rotY, 0]} scale={scale}>
      <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.24, 0.52, 6.4, 8]} />
        <meshStandardMaterial color="#4D4035" roughness={0.96} />
      </mesh>
      <mesh position={[0.75, 5.8, 0.2]} rotation={[0.15, 0.2, -0.55]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 3.2, 6]} />
        <meshStandardMaterial color="#4D4035" roughness={0.96} />
      </mesh>
      <mesh position={[-0.7, 5.5, -0.3]} rotation={[-0.18, 0.4, 0.52]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 2.9, 6]} />
        <meshStandardMaterial color="#4D4035" roughness={0.96} />
      </mesh>
      {[
        [0, 7.6, 0, 0, 0, 7.0],
        [0.4, 7.8, 0.2, 0, 1.05, 6.6],
        [-0.3, 7.5, -0.2, 0, 2.1, 6.4],
        [1.1, 6.8, 0.3, 0.62, 0.5, 5.6],
        [-1.0, 6.6, -0.4, -0.6, 1.6, 5.4],
        [0, 8.9, 0, Math.PI / 2 - 0.14, 0.4, 6.4],
      ].map(([cx, cy, cz, rx, ry, sz], i) => (
        <mesh key={i} position={[cx, cy, cz]} rotation={[rx, ry, 0]} castShadow>
          <planeGeometry args={[sz, sz]} />
          <meshStandardMaterial
            map={textures.leafTex}
            alphaTest={0.38}
            side={THREE.DoubleSide}
            roughness={0.86}
            color={i % 2 === 0 ? '#7E8F70' : '#687A5C'}
          />
        </mesh>
      ))}
    </group>
  );
}

// Low Understory Tropical Fern Cluster softening edges between stone & forest
function FernCluster({ position, scale = 1, textures }) {
  return (
    <group position={position} scale={scale}>
      {[0, 1.05, 2.1, 3.15, 4.2, 5.25].map((ang, i) => (
        <mesh key={i} position={[0, 0.65, 0]} rotation={[0.88, ang, 0]} castShadow>
          <planeGeometry args={[1.05, 1.85]} />
          <meshStandardMaterial
            map={textures.frondTex}
            alphaTest={0.38}
            side={THREE.DoubleSide}
            roughness={0.86}
            color={i % 2 === 0 ? '#6E825E' : '#586A4D'}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function TropicalLandscape({ textures, mistMat, pondWaterMat, isMobile, rigRef }) {
  const bollardRefs = useRef([]);

  const { palmTrunkGeo, palmFrondGeo, mountainGeo } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.18, 2.8, 0.05),
      new THREE.Vector3(0.45, 5.9, -0.04),
      new THREE.Vector3(0.8, 8.9, 0),
    ]);
    const trunk = new THREE.TubeGeometry(curve, 12, 0.22, 8, false);

    const frond = new THREE.PlaneGeometry(2.1, 4.9, 2, 10);
    frond.translate(0, 2.45, 0);
    const pos = frond.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const t = y / 4.9;
      pos.setZ(i, t * t * 1.68);
      pos.setY(i, y * 0.86);
    }
    frond.computeVertexNormals();

    const ridge = new THREE.PlaneGeometry(340, 120, 48, 12);
    const rpos = ridge.attributes.position;
    for (let i = 0; i < rpos.count; i++) {
      const x = rpos.getX(i);
      const y = rpos.getY(i);
      const normY = (y + 60) / 120;
      const h =
        (Math.sin(x * 0.028) * 14 +
          Math.cos(x * 0.057 + 1.2) * 8 +
          Math.sin(x * 0.11 + 2.4) * 3.5 +
          26) *
        Math.pow(Math.max(0, normY), 0.72);
      rpos.setZ(i, Math.max(0, h));
    }
    ridge.computeVertexNormals();

    return { palmTrunkGeo: trunk, palmFrondGeo: frond, mountainGeo: ridge };
  }, []);

  useEffect(() => {
    return () => {
      palmTrunkGeo.dispose();
      palmFrondGeo.dispose();
      mountainGeo.dispose();
    };
  }, [palmTrunkGeo, palmFrondGeo, mountainGeo]);

  const { palms, trees, ferns, bollards, mistRibbons } = useMemo(() => {
    const pList = [
      [-6.2, 23.5, 1.05, 0.4],
      [6.4, 22.8, 1.15, 2.7],
      [-7.2, 13.5, 0.95, 1.1],
      [7.4, 13.0, 1.02, 3.8],
      [-8.5, 4.5, 1.1, 0.9],
      [8.6, 4.0, 1.05, 4.2],
      [-17.2, -16, 1.12, 1.8],
      [17.4, -15, 1.18, 4.9],
      [-16.4, -27.5, 1.04, 0.2],
      [16.8, -28.0, 1.08, 3.1],
      [-11.5, -35.5, 0.92, 1.5],
      [12.2, -35.0, 0.96, 4.4],
    ];
    if (!isMobile) {
      for (let i = 0; i < 24; i++) {
        const a = rand(100 + i * 3.1) * Math.PI * 2;
        const r = 24 + rand(200 + i * 2.9) * 34;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r - 4;
        if (isClear(x, z)) continue;
        pList.push([x, z, 0.9 + rand(300 + i) * 0.45, rand(400 + i) * Math.PI * 2]);
      }
    }

    const tList = [];
    const targetCount = isMobile ? 32 : 76;
    let seed = 1;
    while (tList.length < targetCount && seed < 1100) {
      seed++;
      const a = rand(seed * 1.9) * Math.PI * 2;
      const r = 22 + Math.pow(rand(seed * 2.7), 0.78) * 58;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r - 6;
      if (isClear(x, z)) continue;
      tList.push([x, z, 0.9 + rand(seed * 3.3) * 0.65, rand(seed * 5.7) * Math.PI * 2]);
    }

    // Lush architectural landscaping softening stone edges
    const fList = [
      [-4.6, 17.8, 1.1], [4.6, 17.8, 1.05],
      [-5.6, 14.8, 0.95], [5.6, 14.8, 1.0],
      [-4.2, 2.0, 0.85], [4.2, 2.0, 0.85],
      [-15.2, -1.5, 1.15], [15.2, -1.5, 1.1],
      [-16.2, -21.5, 1.05], [16.2, -21.5, 1.05],
      [-16.0, -31.5, 1.15], [16.0, -31.5, 1.1],
      [-12.5, -34.2, 0.9], [12.5, -34.2, 0.92],
    ];

    const bList = [
      [-3.3, 24.5], [3.3, 24.5],
      [-3.3, 19.5], [3.3, 19.5],
      [-3.3, 11.5], [3.3, 11.5],
      [-3.3, 5.5], [3.3, 5.5],
      [-3.3, 0.5], [3.3, 0.5],
    ];

    // Whisper-light distant mountain valley air ONLY (never floating over the building!)
    const mList = [
      { pos: [-28, 14, -84], size: [86, 26] },
      { pos: [34, 15, -92], size: [92, 28] },
    ];

    return { palms: pList, trees: tList, ferns: fList, bollards: bList, mistRibbons: mList };
  }, [isMobile]);

  useFrame(() => {
    const glow = 0.35 + rigRef.current.timeOfDay * 0.55;
    bollardRefs.current.forEach((m) => {
      if (m) m.emissiveIntensity = glow;
    });
  });

  return (
    <group name="tropical-landscape">
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[380, 380]} />
        <meshStandardMaterial map={textures.moss} roughness={0.96} color="#5C6A50" />
      </mesh>

      {/* Distant Layered Mountain Ridgelines */}
      <mesh geometry={mountainGeo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -138]}>
        <meshStandardMaterial color="#4A5B4B" roughness={0.98} />
      </mesh>
      <mesh geometry={mountainGeo} rotation={[-Math.PI / 2, 0, 0.2]} position={[0, -3, -176]} scale={[1.25, 1.15, 1.4]}>
        <meshStandardMaterial color="#627368" roughness={0.98} />
      </mesh>
      <mesh geometry={mountainGeo} rotation={[-Math.PI / 2, 0, Math.PI * 0.55]} position={[148, -2, -12]} scale={[1.1, 1.0, 1.1]}>
        <meshStandardMaterial color="#4F6050" roughness={0.98} />
      </mesh>
      <mesh geometry={mountainGeo} rotation={[-Math.PI / 2, 0, -Math.PI * 0.55]} position={[-148, -2, -12]} scale={[1.1, 1.0, 1.1]}>
        <meshStandardMaterial color="#4F6050" roughness={0.98} />
      </mesh>

      {palms.map(([x, z, s, ry], i) => (
        <RealisticPalm
          key={`palm-${i}`}
          position={[x, 0, z]}
          scale={s}
          rotY={ry}
          frondGeo={palmFrondGeo}
          trunkGeo={palmTrunkGeo}
          textures={textures}
        />
      ))}

      {trees.map(([x, z, s, ry], i) => (
        <CanopyTree key={`tree-${i}`} position={[x, 0, z]} scale={s} rotY={ry} textures={textures} />
      ))}

      {ferns.map(([x, z, s], i) => (
        <FernCluster key={`fern-${i}`} position={[x, 0, z]} scale={s} textures={textures} />
      ))}

      {mistRibbons.map((m, i) => (
        <mesh key={`mist-${i}`} position={m.pos} material={mistMat}>
          <planeGeometry args={m.size} />
        </mesh>
      ))}

      {/* Approach Honed Basalt Driveway */}
      <mesh position={[0, 0.03, 37]} receiveShadow>
        <boxGeometry args={[6.2, 0.06, 42]} />
        <meshStandardMaterial
          map={textures.slate}
          bumpMap={textures.slateBump}
          bumpScale={0.015}
          color="#78756C"
          roughness={0.86}
        />
      </mesh>

      {/* Arrival Travertine Courtyard Pathway */}
      <mesh position={[0, 0.04, 6.5]} receiveShadow>
        <boxGeometry args={[5.8, 0.08, 19.5]} />
        <meshStandardMaterial
          map={textures.stone}
          bumpMap={textures.stoneBump}
          bumpScale={0.02}
          roughness={0.82}
        />
      </mesh>
      <mesh position={[0, 0.04, -1.2]} receiveShadow>
        <boxGeometry args={[28, 0.08, 4.4]} />
        <meshStandardMaterial map={textures.stone} roughness={0.82} />
      </mesh>

      {/* Twin Mirror-Still Arrival Reflecting Pools */}
      {[-7.6, 7.6].map((rx) => (
        <group key={rx} position={[rx, 0, 8.0]}>
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.2, 0.28, 11.4]} />
            <meshStandardMaterial map={textures.slate} roughness={0.72} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.29, 0]} material={pondWaterMat}>
            <planeGeometry args={[7.6, 10.8, 16, 16]} />
          </mesh>
        </group>
      ))}

      {/* Understated Architectural Bronze Bollard Lights */}
      {bollards.map(([bx, bz], i) => (
        <group key={i} position={[bx, 0.04, bz]}>
          <mesh position={[0, 0.3, 0]} castShadow>
            <boxGeometry args={[0.14, 0.6, 0.14]} />
            <meshStandardMaterial color="#36352F" roughness={0.58} metalness={0.45} />
          </mesh>
          <mesh position={[0, 0.48, 0]}>
            <boxGeometry args={[0.15, 0.06, 0.15]} />
            <meshStandardMaterial
              ref={(el) => { bollardRefs.current[i] = el; }}
              color="#F5E8CE"
              emissive="#E6BD80"
              emissiveIntensity={0.45}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
