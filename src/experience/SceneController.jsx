import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { CAMERA_KEYFRAMES, INITIAL_RIG, SCENES } from './cameraPath';

gsap.registerPlugin(ScrollTrigger);

// Subtle soaring tropical birds circling above the jungle canopy
function SkyBirds() {
  const groupRefs = useRef([]);
  const birds = useMemo(
    () => [
      { radius: 24, height: 22, speed: 0.22, offset: 0 },
      { radius: 30, height: 25, speed: 0.18, offset: 1.9 },
      { radius: 20, height: 27, speed: 0.26, offset: 3.8 },
    ],
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    birds.forEach((b, i) => {
      const g = groupRefs.current[i];
      if (!g) return;
      const a = t * b.speed + b.offset;
      g.position.set(Math.cos(a) * b.radius, b.height + Math.sin(t * 1.4 + i) * 0.8, Math.sin(a) * b.radius - 8);
      g.rotation.y = -a;
      // Gentle wing flap
      const flap = Math.sin(t * 6.5 + i * 2) * 0.35;
      if (g.children[0]) g.children[0].rotation.z = flap;
      if (g.children[1]) g.children[1].rotation.z = -flap;
    });
  });

  return (
    <group name="sky-birds">
      {birds.map((_, i) => (
        <group key={i} ref={(el) => { groupRefs.current[i] = el; }}>
          <mesh position={[-0.45, 0, 0]}><boxGeometry args={[0.9, 0.04, 0.22]} /><meshBasicMaterial color="#F5EFE6" /></mesh>
          <mesh position={[0.45, 0, 0]}><boxGeometry args={[0.9, 0.04, 0.22]} /><meshBasicMaterial color="#F5EFE6" /></mesh>
        </group>
      ))}
    </group>
  );
}

export default function SceneController({
  rigRef,
  skyMat,
  waterMats,
  onProgress,
  scrollContainerId,
}) {
  const { camera, scene } = useThree();
  const sunLightRef = useRef(null);
  const hemiLightRef = useRef(null);
  const fillLightRef = useRef(null);

  const colors = useMemo(
    () => ({
      fogDay: new THREE.Color('#CDD7C8'),
      fogSet: new THREE.Color('#5A4443'),
      sunDay: new THREE.Color('#FFF2D6'),
      sunSet: new THREE.Color('#FF9F5A'),
      hemiSkyDay: new THREE.Color('#A8CBE0'),
      hemiSkySet: new THREE.Color('#C47C7A'),
      hemiGroundDay: new THREE.Color('#42593E'),
      hemiGroundSet: new THREE.Color('#2B2620'),
      tmpFog: new THREE.Color(),
      tmpSun: new THREE.Color(),
      tmpHemiSky: new THREE.Color(),
      tmpHemiGround: new THREE.Color(),
      tmpSunDir: new THREE.Vector3(),
      lookTarget: new THREE.Vector3(),
    }),
    []
  );

  // Build master GSAP timeline strictly synced to scroll progress [0..1]
  useEffect(() => {
    const container = document.getElementById(scrollContainerId);
    if (!container) return;

    const rig = rigRef.current;
    Object.assign(rig, INITIAL_RIG);

    const tl = gsap.timeline({
      defaults: { ease: 'sine.inOut' },
      scrollTrigger: {
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.05,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          let activeIdx = 0;
          for (let i = 0; i < SCENES.length; i++) {
            if (p >= SCENES[i].range[0]) activeIdx = i;
          }
          onProgress?.(p, activeIdx);
        },
      },
    });

    for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
      const from = CAMERA_KEYFRAMES[i];
      const to = CAMERA_KEYFRAMES[i + 1];
      const dur = Math.max(0.01, to.t - from.t);
      tl.to(
        rig,
        {
          posX: to.posX,
          posY: to.posY,
          posZ: to.posZ,
          lookX: to.lookX,
          lookY: to.lookY,
          lookZ: to.lookZ,
          fov: to.fov,
          gateOpen: to.gateOpen,
          balconyOpen: to.balconyOpen,
          timeOfDay: to.timeOfDay,
          duration: dur,
        },
        from.t
      );
    }

    // Trigger initial state immediately
    onProgress?.(0, 0);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [rigRef, onProgress, scrollContainerId]);

  // Smooth per-frame camera, shader, sun & atmospheric fog interpolation
  useFrame(({ clock }) => {
    const elapsed = clock.getElapsedTime();
    const rig = rigRef.current;
    const tod = THREE.MathUtils.clamp(rig.timeOfDay, 0, 1);

    // Subtle organic breathing camera float so even paused frames feel alive
    const driftX = Math.sin(elapsed * 0.45) * 0.08;
    const driftY = Math.cos(elapsed * 0.35) * 0.05;

    camera.position.set(rig.posX + driftX, rig.posY + driftY, rig.posZ);
    colors.lookTarget.set(rig.lookX, rig.lookY, rig.lookZ);
    camera.lookAt(colors.lookTarget);

    if (Math.abs(camera.fov - rig.fov) > 0.01) {
      camera.fov = rig.fov;
      camera.updateProjectionMatrix();
    }

    // Dynamic Sun Trajectory (high morning -> glowing low horizon sunset behind pool!)
    const sunY = THREE.MathUtils.lerp(42, 11.5, tod);
    const sunX = THREE.MathUtils.lerp(36, 18, tod);
    const sunZ = THREE.MathUtils.lerp(24, -62, tod);

    if (sunLightRef.current) {
      sunLightRef.current.position.set(sunX, sunY, sunZ);
      sunLightRef.current.color.copy(colors.tmpSun.lerpColors(colors.sunDay, colors.sunSet, tod));
      sunLightRef.current.intensity = THREE.MathUtils.lerp(2.6, 2.05, tod);
    }

    if (hemiLightRef.current) {
      hemiLightRef.current.color.copy(colors.tmpHemiSky.lerpColors(colors.hemiSkyDay, colors.hemiSkySet, tod));
      hemiLightRef.current.groundColor.copy(
        colors.tmpHemiGround.lerpColors(colors.hemiGroundDay, colors.hemiGroundSet, tod)
      );
      hemiLightRef.current.intensity = THREE.MathUtils.lerp(1.05, 0.72, tod);
    }

    if (fillLightRef.current) {
      fillLightRef.current.intensity = THREE.MathUtils.lerp(0.55, 0.85, tod);
    }

    // Atmospheric distance fog blends seamlessly with sky shader horizon
    if (scene.fog) {
      scene.fog.color.copy(colors.tmpFog.lerpColors(colors.fogDay, colors.fogSet, tod));
    }

    // Sync GLSL sky dome and all reflective water shaders
    colors.tmpSunDir.set(sunX, sunY, sunZ).normalize();
    if (skyMat) {
      skyMat.uniforms.uTimeOfDay.value = tod;
      skyMat.uniforms.uSunDir.value.copy(colors.tmpSunDir);
    }
    waterMats.forEach((mat) => {
      if (!mat) return;
      mat.uniforms.uTime.value = elapsed;
      mat.uniforms.uTimeOfDay.value = tod;
      mat.uniforms.uSunDir.value.copy(colors.tmpSunDir);
    });
  });

  return (
    <>
      <fog attach="fog" args={['#CDD7C8', 38, 178]} />

      {/* Atmospheric Sky Dome */}
      <mesh material={skyMat} scale={[220, 220, 220]}>
        <sphereGeometry args={[1, 32, 20]} />
      </mesh>

      {/* Primary Key Sun Light with Optimized Shadow Map */}
      <directionalLight
        ref={sunLightRef}
        position={[36, 42, 24]}
        intensity={2.6}
        color="#FFF2D6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
        shadow-camera-near={5}
        shadow-camera-far={165}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />

      {/* Natural Jungle Hemisphere Ambient */}
      <hemisphereLight
        ref={hemiLightRef}
        args={['#A8CBE0', '#42593E', 1.05]}
      />

      {/* Subtle Warm Architectural Bounce Fill */}
      <directionalLight
        ref={fillLightRef}
        position={[-28, 18, -32]}
        intensity={0.55}
        color="#FFD5A3"
      />

      <SkyBirds />
    </>
  );
}
