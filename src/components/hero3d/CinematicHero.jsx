import { Component, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { ArrowDown, ArrowRight } from 'lucide-react';

import { HERO_SCENES, INITIAL_HERO_RIG } from './heroTimeline';
import { createHeroPBRTextures, disposeHeroPBRTextures } from './pbrTextures';
import {
  createHeroSkyMaterial,
  createHeroWaterMaterial,
  createMistMaterial,
} from './heroShaders';
import TropicalLandscape from './TropicalLandscape';
import ResortArchitecture from './ResortArchitecture';
import CinematicRig from './CinematicRig';
import { scrollToSection } from '../../utils/scrollToSection';
import heroSanctuaryFallback from '../../assets/hero-sanctuary.jpg';
import './CinematicHero.css';

class HeroWebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="chero-fallback">
          <img
            src={heroSanctuaryFallback}
            alt="SERENITY luxury tropical spa infinity pool overlooking misty mountains"
          />
          <div className="chero-fallback__scrim" />
          <div className="container chero-fallback__inner">
            <span className="chero__eyebrow">01 / Arrival</span>
            <h1 className="display-serif chero__intro-title">
              Escape Into Something <em>Extraordinary</em>
            </h1>
            <p className="chero__intro-sub">
              Discover a world where nature and luxury exist in perfect harmony.
            </p>
            <button
              type="button"
              className="btn-pill btn-pill--light"
              onClick={() => scrollToSection('#philosophy')}
            >
              <span>Discover Your Experience</span>
              <ArrowRight size={14} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function HeroWorld({ triggerRef, isMobile, onSceneUpdate }) {
  const rigRef = useRef({ ...INITIAL_HERO_RIG });

  const assets = useMemo(() => {
    const textures = createHeroPBRTextures(isMobile);
    const skyMat = createHeroSkyMaterial();
    const mistMat = createMistMaterial();
    const poolWaterMat = createHeroWaterMaterial({
      shallow: '#4A7B77',
      deep: '#1D3B3C',
      opacity: 0.88,
      waveScale: 1.0,
    });
    const pondWaterMat = createHeroWaterMaterial({
      shallow: '#35544E',
      deep: '#172926',
      opacity: 0.9,
      waveScale: 0.72,
    });
    const tubWaterMat = createHeroWaterMaterial({
      shallow: '#719F9B',
      deep: '#2F5C59',
      opacity: 0.84,
      waveScale: 1.8,
    });
    return { textures, skyMat, mistMat, poolWaterMat, pondWaterMat, tubWaterMat };
  }, [isMobile]);

  useEffect(() => {
    return () => {
      disposeHeroPBRTextures(assets.textures);
      assets.skyMat.dispose();
      assets.mistMat.dispose();
      assets.poolWaterMat.dispose();
      assets.pondWaterMat.dispose();
      assets.tubWaterMat.dispose();
    };
  }, [assets]);

  const waterMats = useMemo(
    () => [assets.poolWaterMat, assets.pondWaterMat, assets.tubWaterMat],
    [assets]
  );

  return (
    <>
      <CinematicRig
        triggerRef={triggerRef}
        rigRef={rigRef}
        skyMat={assets.skyMat}
        waterMats={waterMats}
        mistMat={assets.mistMat}
        isMobile={isMobile}
        onSceneUpdate={onSceneUpdate}
      />
      <TropicalLandscape
        textures={assets.textures}
        mistMat={assets.mistMat}
        pondWaterMat={assets.pondWaterMat}
        isMobile={isMobile}
        rigRef={rigRef}
      />
      <ResortArchitecture
        textures={assets.textures}
        poolWaterMat={assets.poolWaterMat}
        tubWaterMat={assets.tubWaterMat}
        rigRef={rigRef}
      />
    </>
  );
}

export default function CinematicHero() {
  const triggerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 900 : false
  );
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 899px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const handleSceneUpdate = useCallback((p, idx) => {
    setProgress(p);
    setSceneIdx((prev) => (prev === idx ? prev : idx));
  }, []);

  const scene = HERO_SCENES[sceneIdx] || HERO_SCENES[0];
  const isIntro = sceneIdx === 0 && progress < 0.14;
  const isFinal = progress >= 0.875;

  return (
    <section
      id="hero"
      ref={triggerRef}
      className="chero"
      aria-label="Cinematic 3D Luxury Resort Walkthrough"
    >
      <div className="chero__canvas-wrap">
        {contextLost ? (
          <img
            src={heroSanctuaryFallback}
            alt="SERENITY luxury resort"
            className="chero__lost-img"
          />
        ) : (
          <HeroWebGLErrorBoundary>
            <Canvas
              shadows="percentage"
              dpr={isMobile ? [1, 1.35] : [1, 1.75]}
              camera={{ fov: 46, near: 0.2, far: 360, position: [20, 16.5, 46] }}
              gl={{
                antialias: true,
                powerPreference: 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.96,
              }}
              onCreated={({ gl }) => {
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                  e.preventDefault();
                  setContextLost(true);
                });
              }}
            >
              <color attach="background" args={['#CFD6CA']} />
              <HeroWorld
                triggerRef={triggerRef}
                isMobile={isMobile}
                onSceneUpdate={handleSceneUpdate}
              />
            </Canvas>
          </HeroWebGLErrorBoundary>
        )}
      </div>

      {/* Subtle architectural vignette framing typography */}
      <div className="chero__vignette" aria-hidden="true" />

      {/* SCENE 01 Opening Arrival Title */}
      <div className={`chero__intro ${isIntro ? 'is-visible' : ''}`}>
        <div className="container chero__intro-inner">
          <span className="chero__eyebrow">01 / Arrival · Ubud Highlands</span>
          <h1 className="display-serif chero__intro-title">
            Escape Into Something
            <br />
            <em>Extraordinary</em>
          </h1>
          <p className="chero__intro-sub">
            Discover a world where nature and luxury exist in perfect harmony.
          </p>
        </div>

        <div className="chero__scroll-cue" aria-hidden="true">
          <span>Scroll to begin film</span>
          <ArrowDown size={14} strokeWidth={1.5} />
        </div>
      </div>

      {/* SCENES 02–06 Minimal Bottom-Left Story Labels */}
      <div className={`chero__label ${!isIntro && !isFinal ? 'is-visible' : ''}`}>
        <span className="chero__eyebrow">{scene.eyebrow}</span>
        <h2 key={scene.id} className="display-serif chero__label-title">
          {scene.title}
        </h2>
        <p className="chero__label-sub">{scene.subtitle}</p>
      </div>

      {/* SCENE 07 Final Aerial Reveal Headline + CTA */}
      <div className={`chero__finale ${isFinal ? 'is-visible' : ''}`}>
        <span className="chero__eyebrow chero__eyebrow--plain">SERENITY Sanctuary</span>
        <h2 className="display-serif chero__finale-title">
          Your Sanctuary.
          <br />
          <em>Your Escape.</em>
        </h2>
        <p className="chero__finale-sub">
          Continue below to explore our wellness philosophy, signature rituals, and private spaces.
        </p>
        <button
          type="button"
          className="btn-pill btn-pill--light"
          onClick={() => scrollToSection('#philosophy')}
        >
          <span>Discover Your Experience</span>
          <ArrowRight size={14} strokeWidth={1.6} />
        </button>
      </div>

      {/* Bottom Hairline Film Progress Rail */}
      <div className="chero__progress" aria-hidden="true">
        <span>{scene.index} / 07</span>
        <span className="chero__progress-name">{scene.label}</span>
        <div className="chero__progress-track">
          <div
            className="chero__progress-fill"
            style={{ transform: `scaleX(${Math.max(0.02, progress)})` }}
          />
        </div>
        <span>{Math.round(progress * 100)}%</span>
      </div>
    </section>
  );
}
