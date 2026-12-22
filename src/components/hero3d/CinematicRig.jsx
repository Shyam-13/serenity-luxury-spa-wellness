import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { HERO_KEYFRAMES, HERO_SCENES, INITIAL_HERO_RIG } from './heroTimeline';

gsap.registerPlugin(ScrollTrigger);

export default function CinematicRig({
  triggerRef,
  rigRef,
  skyMat,
  waterMats,
  mistMat,
  isMobile,
  onSceneUpdate,
}) {
  const { camera, scene } = useThree();
  const sunRef = useRef(null);
  const hemiRef = useRef(null);
  const fillRef = useRef(null);

  const palette = useMemo(
    () => ({
      // Natural crisp daylight haze -> gentle warm afternoon air (no theatrical purple/orange fog!)
      fogAM: new THREE.Color('#DCE2DA'),
      fogPM: new THREE.Color('#E3DCD0'),
      sunAM: new THREE.Color('#FFFBF2'),
      sunPM: new THREE.Color('#FBE7C9'),
      hemiSkyAM: new THREE.Color('#CBD9DF'),
      hemiSkyPM: new THREE.Color('#DCD6CA'),
      hemiGroundAM: new THREE.Color('#535F4B'),
      hemiGroundPM: new THREE.Color('#4B483D'),
      tmpFog: new THREE.Color(),
      tmpSun: new THREE.Color(),
      tmpSky: new THREE.Color(),
      tmpGround: new THREE.Color(),
      sunDir: new THREE.Vector3(),
      lookVec: new THREE.Vector3(),
    }),
    []
  );

  // Calm, unhurried Steadicam scroll choreography
  useEffect(() => {
    const triggerEl = triggerRef?.current;
    if (!triggerEl) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rig = rigRef.current;
    Object.assign(rig, INITIAL_HERO_RIG);

    if (prefersReduced) {
      onSceneUpdate?.(0, 0);
      return;
    }

    const scrollLength = isMobile ? '+=460%' : '+=740%';

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top top',
        end: scrollLength,
        pin: true,
        pinSpacing: true,
        scrub: 1.2,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          let activeIdx = 0;
          for (let i = 0; i < HERO_SCENES.length; i++) {
            if (p >= HERO_SCENES[i].range[0]) activeIdx = i;
          }
          onSceneUpdate?.(p, activeIdx);
        },
      },
    });

    for (let i = 0; i < HERO_KEYFRAMES.length - 1; i++) {
      const a = HERO_KEYFRAMES[i];
      const b = HERO_KEYFRAMES[i + 1];
      tl.to(
        rig,
        {
          posX: b.posX,
          posY: b.posY,
          posZ: b.posZ,
          lookX: b.lookX,
          lookY: b.lookY,
          lookZ: b.lookZ,
          fov: b.fov,
          entryDoors: b.entryDoors,
          poolSlider: b.poolSlider,
          timeOfDay: b.timeOfDay,
          duration: Math.max(0.01, b.t - a.t),
          ease: 'sine.inOut',
        },
        a.t
      );
    }

    onSceneUpdate?.(0, 0);

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [triggerRef, rigRef, isMobile, onSceneUpdate]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const rig = rigRef.current;
    const tod = THREE.MathUtils.clamp(rig.timeOfDay, 0, 1);

    // Whisper-subtle natural handheld settle (barely perceptible, never sway-y)
    const breatheX = Math.sin(t * 0.32) * 0.014;
    const breatheY = Math.cos(t * 0.25) * 0.01;

    camera.position.set(rig.posX + breatheX, rig.posY + breatheY, rig.posZ);
    palette.lookVec.set(rig.lookX, rig.lookY, rig.lookZ);
    camera.lookAt(palette.lookVec);

    if (Math.abs(camera.fov - rig.fov) > 0.01) {
      camera.fov = rig.fov;
      camera.updateProjectionMatrix();
    }

    // Realistic gentle sun elevation: high soft morning -> pleasant warm late afternoon
    const sunX = THREE.MathUtils.lerp(42, 26, tod);
    const sunY = THREE.MathUtils.lerp(48, 22, tod);
    const sunZ = THREE.MathUtils.lerp(28, -56, tod);

    if (sunRef.current) {
      sunRef.current.position.set(sunX, sunY, sunZ);
      sunRef.current.color.copy(palette.tmpSun.lerpColors(palette.sunAM, palette.sunPM, tod));
      sunRef.current.intensity = THREE.MathUtils.lerp(2.2, 2.05, tod);
    }

    if (hemiRef.current) {
      hemiRef.current.color.copy(palette.tmpSky.lerpColors(palette.hemiSkyAM, palette.hemiSkyPM, tod));
      hemiRef.current.groundColor.copy(
        palette.tmpGround.lerpColors(palette.hemiGroundAM, palette.hemiGroundPM, tod)
      );
      hemiRef.current.intensity = THREE.MathUtils.lerp(1.22, 1.05, tod);
    }

    if (fillRef.current) {
      fillRef.current.intensity = THREE.MathUtils.lerp(0.55, 0.65, tod);
    }

    if (scene.fog) {
      scene.fog.color.copy(palette.tmpFog.lerpColors(palette.fogAM, palette.fogPM, tod));
    }

    palette.sunDir.set(sunX, sunY, sunZ).normalize();
    if (skyMat) {
      skyMat.uniforms.uTimeOfDay.value = tod;
      skyMat.uniforms.uSunDir.value.copy(palette.sunDir);
    }
    if (mistMat) {
      mistMat.uniforms.uTime.value = t;
      mistMat.uniforms.uTimeOfDay.value = tod;
    }
    waterMats.forEach((mat) => {
      if (!mat) return;
      mat.uniforms.uTime.value = t;
      mat.uniforms.uTimeOfDay.value = tod;
      mat.uniforms.uSunDir.value.copy(palette.sunDir);
    });
  });

  return (
    <>
      {/* Gentle far-field aerial perspective so foreground architecture stays tack sharp */}
      <fog attach="fog" args={['#DCE2DA', 54, 225]} />

      {/* Neutral Architectural Daylight IBL for lifelike reflections on glass, stone & brass */}
      <Environment resolution={256} frames={1} environmentIntensity={0.82}>
        <Lightformer form="rect" intensity={1.8} position={[0, 18, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[36, 36, 1]} color="#F2F4F2" />
        <Lightformer form="circle" intensity={2.1} position={[26, 18, -22]} scale={14} color="#FFF3E0" />
        <Lightformer form="rect" intensity={1.0} position={[-20, 8, 14]} rotation={[0, Math.PI / 2, 0]} scale={[24, 12, 1]} color="#E1E7E6" />
        <Lightformer form="rect" intensity={0.75} position={[0, -6, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[40, 40, 1]} color="#595E52" />
      </Environment>

      {/* Atmospheric Sky Dome */}
      <mesh material={skyMat} scale={[240, 240, 240]}>
        <sphereGeometry args={[1, 32, 20]} />
      </mesh>

      {/* Soft Natural Daylight Key Sun */}
      <directionalLight
        ref={sunRef}
        position={[42, 48, 28]}
        intensity={2.2}
        color="#FFFBF2"
        castShadow
        shadow-mapSize={isMobile ? [1024, 1024] : [2048, 2048]}
        shadow-camera-left={-44}
        shadow-camera-right={44}
        shadow-camera-top={44}
        shadow-camera-bottom={-44}
        shadow-camera-near={5}
        shadow-camera-far={175}
        shadow-bias={-0.00035}
        shadow-normalBias={0.03}
        shadow-radius={4}
      />

      {/* Open Natural Sky/Forest Bounce */}
      <hemisphereLight ref={hemiRef} args={['#CBD9DF', '#535F4B', 1.22]} />

      {/* Subtle Warm Architectural Bounce Fill */}
      <directionalLight ref={fillRef} position={[-28, 16, -24]} intensity={0.55} color="#EFE9DF" />
    </>
  );
}
