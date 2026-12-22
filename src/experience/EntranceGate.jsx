import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function EntranceGate({ textures, rigRef }) {
  const leftGateRef = useRef(null);
  const rightGateRef = useRef(null);
  const glowMatRef = useRef([]);

  useFrame(({ clock }) => {
    const open = THREE.MathUtils.clamp(rigRef.current.gateOpen, 0, 1);
    const angle = open * 1.44; // ~82.5 degrees inward swing

    if (leftGateRef.current) {
      leftGateRef.current.rotation.y = angle;
    }
    if (rightGateRef.current) {
      rightGateRef.current.rotation.y = -angle;
    }

    const pulse = 0.8 + rigRef.current.timeOfDay * 1.9 + Math.sin(clock.getElapsedTime() * 1.8) * 0.1;
    glowMatRef.current.forEach((m) => {
      if (m) m.emissiveIntensity = pulse;
    });
  });

  return (
    <group name="grand-entrance" position={[0, 0, 24]}>
      {/* Flanking Curved Low Limestone Perimeter Walls */}
      <mesh position={[-12.5, 1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[16, 2.6, 0.85]} />
        <meshStandardMaterial map={textures.limestone} color="#E6DDD0" roughness={0.84} />
      </mesh>
      <mesh position={[12.5, 1.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[16, 2.6, 0.85]} />
        <meshStandardMaterial map={textures.limestone} color="#E6DDD0" roughness={0.84} />
      </mesh>

      {/* Raised Tropical Planter Beds Flanking Entrance */}
      {[-7.2, 7.2].map((px) => (
        <group key={px} position={[px, 0, 1.9]}>
          <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.4, 0.64, 2.2]} />
            <meshStandardMaterial map={textures.basalt} color="#585952" roughness={0.84} />
          </mesh>
          {[-1.2, 0, 1.2].map((bx, i) => (
            <mesh key={i} position={[bx, 0.92, (i - 1) * 0.25]} castShadow>
              <dodecahedronGeometry args={[0.58 + (i % 2) * 0.12, 0]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#3D7344' : '#50894D'} roughness={0.78} flatShading />
            </mesh>
          ))}
        </group>
      ))}

      {/* Monumental Stone Gate Pillars (gap width = 7.4m for cinematic drive-through!) */}
      {[-4.2, 4.2].map((px, idx) => (
        <group key={px} position={[px, 0, 0]}>
          <mesh position={[0, 2.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.25, 5.7, 1.4]} />
            <meshStandardMaterial map={textures.limestone} color="#E9E0D1" roughness={0.8} />
          </mesh>
          {/* Decorative Brass Collar */}
          <mesh position={[0, 4.65, 0]}>
            <boxGeometry args={[1.34, 0.16, 1.48]} />
            <meshStandardMaterial color="#BFA26B" metalness={0.62} roughness={0.34} />
          </mesh>
          {/* Pillar Sconce Lantern */}
          <mesh position={[0, 2.7, 0.78]}>
            <boxGeometry args={[0.26, 0.56, 0.18]} />
            <meshStandardMaterial
              ref={(el) => {
                glowMatRef.current[idx] = el;
              }}
              color="#FFE5B4"
              emissive="#FFB85C"
              emissiveIntensity={1.2}
              roughness={0.35}
            />
          </mesh>
        </group>
      ))}

      {/* Soaring Overhanging Teak Entrance Canopy */}
      <mesh position={[0, 5.95, 0]} castShadow receiveShadow>
        <boxGeometry args={[12.8, 0.58, 3.6]} />
        <meshStandardMaterial map={textures.teak} color="#6F4C32" roughness={0.72} />
      </mesh>
      <mesh position={[0, 6.45, 0]} castShadow>
        <boxGeometry args={[10.8, 0.42, 2.4]} />
        <meshStandardMaterial color="#3A453B" roughness={0.84} />
      </mesh>

      {/* Elegant Resort Name Sign Facing South (+Z) */}
      <mesh position={[0, 5.25, 1.15]} castShadow>
        <boxGeometry args={[5.8, 1.45, 0.18]} />
        <meshStandardMaterial map={textures.entranceSign} roughness={0.48} metalness={0.18} />
      </mesh>
      {/* Brass Sign Frame Trim */}
      <mesh position={[0, 5.25, 1.12]}>
        <boxGeometry args={[5.96, 1.6, 0.12]} />
        <meshStandardMaterial color="#B6985F" metalness={0.65} roughness={0.32} />
      </mesh>

      {/* LEFT HINGED CEDAR & BRASS GATE (pivot at x = -3.55) */}
      <group ref={leftGateRef} position={[-3.55, 0, 0]} name="entrance-gate-left">
        <group position={[1.75, 2.05, 0]}>
          {/* Outer brass-trimmed frame */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[3.45, 3.9, 0.22]} />
            <meshStandardMaterial map={textures.teak} color="#764F34" roughness={0.66} />
          </mesh>
          {/* Decorative vertical gold inlay ribs */}
          {[-1.2, -0.6, 0, 0.6, 1.2].map((rx) => (
            <mesh key={rx} position={[rx, 0, 0.125]}>
              <boxGeometry args={[0.06, 3.45, 0.04]} />
              <meshStandardMaterial color="#CBB386" metalness={0.68} roughness={0.3} />
            </mesh>
          ))}
          {/* Center Medallion Handle */}
          <mesh position={[1.38, 0, 0.17]}>
            <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
            <meshStandardMaterial color="#D4BD8E" metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* RIGHT HINGED CEDAR & BRASS GATE (pivot at x = +3.55) */}
      <group ref={rightGateRef} position={[3.55, 0, 0]} name="entrance-gate-right">
        <group position={[-1.75, 2.05, 0]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[3.45, 3.9, 0.22]} />
            <meshStandardMaterial map={textures.teak} color="#764F34" roughness={0.66} />
          </mesh>
          {[-1.2, -0.6, 0, 0.6, 1.2].map((rx) => (
            <mesh key={rx} position={[rx, 0, 0.125]}>
              <boxGeometry args={[0.06, 3.45, 0.04]} />
              <meshStandardMaterial color="#CBB386" metalness={0.68} roughness={0.3} />
            </mesh>
          ))}
          <mesh position={[-1.38, 0, 0.17]}>
            <cylinderGeometry args={[0.16, 0.16, 0.08, 16]} />
            <meshStandardMaterial color="#D4BD8E" metalness={0.75} roughness={0.25} />
          </mesh>
        </group>
      </group>

      {/* Security & Reception Pavilion (East Side) */}
      <group position={[9.4, 0, -2.5]} name="reception-pavilion">
        <mesh position={[0, 0.16, 0]} receiveShadow>
          <boxGeometry args={[4.4, 0.32, 3.8]} />
          <meshStandardMaterial map={textures.basalt} color="#585B54" roughness={0.84} />
        </mesh>
        {/* Timber Columns */}
        {[[-1.8, -1.5], [1.8, -1.5], [-1.8, 1.5], [1.8, 1.5]].map(([cx, cz], i) => (
          <mesh key={i} position={[cx, 1.65, cz]} castShadow>
            <cylinderGeometry args={[0.14, 0.14, 3.0, 8]} />
            <meshStandardMaterial map={textures.teak} roughness={0.7} />
          </mesh>
        ))}
        {/* Reception Counter */}
        <mesh position={[0, 0.85, 0.8]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 1.05, 0.85]} />
          <meshStandardMaterial map={textures.limestone} color="#E9E0D1" roughness={0.75} />
        </mesh>
        {/* Warm Reception Interior Lamp Glow */}
        <mesh position={[0, 2.5, 0.2]}>
          <sphereGeometry args={[0.24, 12, 12]} />
          <meshStandardMaterial
            ref={(el) => {
              glowMatRef.current[2] = el;
            }}
            color="#FFF0CA"
            emissive="#FFB95E"
            emissiveIntensity={1.3}
          />
        </mesh>
        {/* Hipped Resort Roof */}
        <mesh position={[0, 3.6, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[3.9, 1.35, 4]} />
          <meshStandardMaterial color="#3A473C" roughness={0.84} />
        </mesh>
      </group>
    </group>
  );
}
