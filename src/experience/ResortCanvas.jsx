import { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

import { INITIAL_RIG } from './cameraPath';
import { createResortTextures, disposeResortTextures } from './textures';
import { createSkyMaterial, createWaterMaterial } from './shaders';
import JungleEnvironment from './JungleEnvironment';
import EntranceGate from './EntranceGate';
import MainBuilding from './MainBuilding';
import Interiors from './Interiors';
import InfinityPool from './InfinityPool';
import SceneController from './SceneController';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="webgl-fallback">
          <h2>3D Experience Unavailable</h2>
          <p>
            Your browser or graphics driver could not initialize WebGL. Please try a
            modern desktop browser with hardware acceleration enabled.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function ResortWorld({ onProgress, scrollContainerId }) {
  const rigRef = useRef({ ...INITIAL_RIG });

  const assets = useMemo(() => {
    const textures = createResortTextures();
    const skyMat = createSkyMaterial();
    const poolWaterMat = createWaterMaterial({
      shallowColor: '#3EC4B6',
      deepColor: '#0E585D',
      opacity: 0.9,
      rippleScale: 1.0,
    });
    const pondWaterMat = createWaterMaterial({
      shallowColor: '#2D6B62',
      deepColor: '#133731',
      opacity: 0.92,
      rippleScale: 0.72,
    });
    const jacuzziWaterMat = createWaterMaterial({
      shallowColor: '#6CE3D4',
      deepColor: '#1B8B83',
      opacity: 0.88,
      rippleScale: 2.3,
    });
    return { textures, skyMat, poolWaterMat, pondWaterMat, jacuzziWaterMat };
  }, []);

  useEffect(() => {
    return () => {
      disposeResortTextures(assets.textures);
      assets.skyMat.dispose();
      assets.poolWaterMat.dispose();
      assets.pondWaterMat.dispose();
      assets.jacuzziWaterMat.dispose();
    };
  }, [assets]);

  const waterMats = useMemo(
    () => [assets.poolWaterMat, assets.pondWaterMat, assets.jacuzziWaterMat],
    [assets]
  );

  return (
    <>
      <SceneController
        rigRef={rigRef}
        skyMat={assets.skyMat}
        waterMats={waterMats}
        onProgress={onProgress}
        scrollContainerId={scrollContainerId}
      />
      <JungleEnvironment
        textures={assets.textures}
        pondWaterMat={assets.pondWaterMat}
        rigRef={rigRef}
      />
      <EntranceGate textures={assets.textures} rigRef={rigRef} />
      <MainBuilding textures={assets.textures} rigRef={rigRef} />
      <Interiors
        textures={assets.textures}
        jacuzziWaterMat={assets.jacuzziWaterMat}
        rigRef={rigRef}
      />
      <InfinityPool
        textures={assets.textures}
        poolWaterMat={assets.poolWaterMat}
        rigRef={rigRef}
      />
    </>
  );
}

export default function ResortCanvas({ onProgress, scrollContainerId }) {
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return (
      <div className="webgl-fallback">
        <h2>Graphics Context Interrupted</h2>
        <p>Please reload the page to resume exploring the 3D resort sanctuary.</p>
      </div>
    );
  }

  return (
    <CanvasErrorBoundary>
      <div className="world-canvas" aria-label="Interactive 3D Luxury Jungle Resort">
        <Canvas
          shadows="percentage"
          dpr={[1, 1.75]}
          camera={{ fov: 46, near: 0.25, far: 380, position: [34, 27, 56] }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setContextLost(true);
            });
          }}
        >
          <color attach="background" args={['#CDD7C8']} />
          <ResortWorld
            onProgress={onProgress}
            scrollContainerId={scrollContainerId}
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
