import * as THREE from 'three';

// Calm, natural architectural photography sky dome:
// Soft misty morning daylight (0) -> warm pale golden afternoon (1) — never theatrical neon sunset!
export function createHeroSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTimeOfDay: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(0.48, 0.52, -0.7).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vDir = normalize(wp.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTimeOfDay;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      void main() {
        float h = clamp(vDir.y, -0.15, 1.0);
        float t = clamp(uTimeOfDay, 0.0, 1.0);

        // Restrained, lifelike photographic sky tones
        vec3 zenithAM = vec3(0.50, 0.62, 0.72);
        vec3 midAM = vec3(0.76, 0.82, 0.85);
        vec3 horizonAM = vec3(0.91, 0.90, 0.86);

        vec3 zenithPM = vec3(0.46, 0.56, 0.66);
        vec3 midPM = vec3(0.78, 0.79, 0.76);
        vec3 horizonPM = vec3(0.93, 0.85, 0.74);

        vec3 zenith = mix(zenithAM, zenithPM, t);
        vec3 mid = mix(midAM, midPM, t);
        vec3 horizon = mix(horizonAM, horizonPM, t);

        vec3 col = mix(horizon, mid, smoothstep(0.0, 0.30, h));
        col = mix(col, zenith, smoothstep(0.24, 0.86, h));

        // Gentle diffused sunlight glow (no harsh flare)
        float sunCos = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);
        vec3 sunHue = mix(vec3(1.0, 0.98, 0.93), vec3(1.0, 0.89, 0.74), t);
        col += sunHue * pow(sunCos, 12.0) * (0.14 + 0.1 * t);
        col += sunHue * smoothstep(0.9978, 0.9996, sunCos) * 0.55;

        // Soft neutral horizon blend
        vec3 mistFloor = mix(vec3(0.84, 0.86, 0.83), vec3(0.82, 0.78, 0.73), t);
        col = mix(mistFloor, col, smoothstep(-0.08, 0.04, h));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// Natural Resort Pool Water Shader (calm mineral jade/slate tint, realistic crisp sky reflection)
export function createHeroWaterMaterial({
  shallow = '#4D7E7B',
  deep = '#1E3C3E',
  opacity = 0.86,
  waveScale = 1.0,
} = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uTimeOfDay: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.48, 0.52, -0.7).normalize() },
      uShallow: { value: new THREE.Color(shallow) },
      uDeep: { value: new THREE.Color(deep) },
      uOpacity: { value: opacity },
      uWaveScale: { value: waveScale },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uWaveScale;
      varying vec3 vWorld;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 p = position;
        float w = sin(p.x * 1.4 * uWaveScale + uTime * 0.9) * cos(p.y * 1.2 * uWaveScale + uTime * 0.75);
        p.z += w * 0.011; // calm glassy resort water
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uTimeOfDay;
      uniform vec3 uSunDir;
      uniform vec3 uShallow;
      uniform vec3 uDeep;
      uniform float uOpacity;
      uniform float uWaveScale;

      varying vec3 vWorld;
      varying vec2 vUv;

      void main() {
        float t = clamp(uTimeOfDay, 0.0, 1.0);
        vec2 p = vWorld.xz * 0.85 * uWaveScale;

        // Subtle calm surface micro-ripples
        float nx = cos(p.x * 2.8 + uTime * 0.95) * 0.036
                 + sin((p.x * 1.5 + p.y * 2.1) * 3.1 - uTime * 1.25) * 0.022;
        float nz = sin(p.y * 3.0 + uTime * 0.85) * 0.036
                 + cos((p.x * 1.8 - p.y * 1.6) * 2.9 + uTime * 1.1) * 0.022;
        vec3 n = normalize(vec3(nx, 1.0, nz));

        vec3 v = normalize(cameraPosition - vWorld);
        float fresnel = pow(1.0 - max(dot(v, n), 0.0), 3.2);

        // Very soft natural caustic shimmer
        float c = sin(p.x * 5.2 + sin(p.y * 4.4 + uTime * 0.65))
                * cos(p.y * 4.6 - cos(p.x * 3.9 - uTime * 0.55));
        float caustic = smoothstep(0.68, 1.0, (c + 1.0) * 0.5) * 0.085;

        vec3 col = mix(uDeep, uShallow, 0.44 + caustic);
        vec3 skyRef = mix(vec3(0.79, 0.84, 0.86), vec3(0.89, 0.83, 0.75), t);
        col = mix(col, skyRef, clamp(fresnel * 0.72, 0.08, 0.76));

        // Soft natural sunlight glint
        vec3 h = normalize(normalize(uSunDir) + v);
        float spec = pow(max(dot(n, h), 0.0), 210.0);
        vec3 sunCol = mix(vec3(1.0, 0.98, 0.94), vec3(1.0, 0.90, 0.76), t);
        col += sunCol * spec * 0.85;

        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });
}

// Whisper-light distant mountain valley haze ribbon (kept super subtle!)
export function createMistMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uTimeOfDay: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uTimeOfDay;
      varying vec2 vUv;

      void main() {
        float radial = smoothstep(0.5, 0.08, length(vUv - vec2(0.5)));
        float drift = sin(vUv.x * 5.0 + uTime * 0.12) * cos(vUv.y * 4.0 - uTime * 0.09);
        float alpha = radial * (0.065 + drift * 0.02);
        vec3 col = mix(vec3(0.92, 0.92, 0.89), vec3(0.94, 0.88, 0.80), uTimeOfDay);
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.1));
      }
    `,
  });
}
