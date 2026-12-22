import * as THREE from 'three';

// Stylized Atmospheric Sky Dome Shader
// Smoothly transitions from golden tropical morning (uTime=0) to luminous amber-violet sunset (uTime=1)
export function createSkyMaterial() {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTimeOfDay: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(0.42, 0.34, -0.84).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(worldPos.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTimeOfDay;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;

      void main() {
        float h = clamp(vWorldDir.y, -0.1, 1.0);
        float t = clamp(uTimeOfDay, 0.0, 1.0);

        // Morning palette (soft airy azure -> warm cream horizon)
        vec3 zenithDay = vec3(0.28, 0.50, 0.68);
        vec3 midDay = vec3(0.62, 0.77, 0.84);
        vec3 horizonDay = vec3(0.97, 0.91, 0.80);

        // Sunset palette (deep twilight indigo -> rose coral -> glowing amber gold)
        vec3 zenithSet = vec3(0.14, 0.16, 0.30);
        vec3 midSet = vec3(0.56, 0.35, 0.40);
        vec3 horizonSet = vec3(0.98, 0.62, 0.36);

        vec3 zenith = mix(zenithDay, zenithSet, t);
        vec3 mid = mix(midDay, midSet, t);
        vec3 horizon = mix(horizonDay, horizonSet, t);

        vec3 col = mix(horizon, mid, smoothstep(0.0, 0.32, h));
        col = mix(col, zenith, smoothstep(0.24, 0.88, h));

        // Sun glow & crisp stylized disc
        float sunDot = max(dot(normalize(vWorldDir), normalize(uSunDir)), 0.0);
        vec3 sunColor = mix(vec3(1.0, 0.94, 0.78), vec3(1.0, 0.66, 0.36), t);
        col += sunColor * pow(sunDot, 10.0) * (0.28 + 0.16 * t);
        col += sunColor * smoothstep(0.9965, 0.9992, sunDot) * 0.95;

        // Warm misty valley floor blend
        vec3 fogGround = mix(vec3(0.84, 0.86, 0.80), vec3(0.36, 0.28, 0.30), t);
        col = mix(fogGround, col, smoothstep(-0.08, 0.05, h));

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// Animated Reflective Water Shader for Infinity Pool, Reflecting Basins & Jacuzzi
export function createWaterMaterial(options = {}) {
  const {
    shallowColor = '#3BAEA0',
    deepColor = '#11585B',
    opacity = 0.88,
    rippleScale = 1.0,
  } = options;

  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uTimeOfDay: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.42, 0.34, -0.84).normalize() },
      uShallow: { value: new THREE.Color(shallowColor) },
      uDeep: { value: new THREE.Color(deepColor) },
      uOpacity: { value: opacity },
      uRippleScale: { value: rippleScale },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uRippleScale;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying float vWave;

      void main() {
        vUv = uv;
        vec3 pos = position;
        float w1 = sin(pos.x * 1.1 * uRippleScale + uTime * 1.35) * cos(pos.y * 0.95 * uRippleScale + uTime * 1.05);
        float w2 = sin((pos.x * 0.7 - pos.y * 1.3) * 1.6 * uRippleScale - uTime * 1.65);
        float wave = (w1 * 0.65 + w2 * 0.35) * 0.035;
        pos.z += wave;
        vWave = wave;
        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uTimeOfDay;
      uniform vec3 uSunDir;
      uniform vec3 uShallow;
      uniform vec3 uDeep;
      uniform float uOpacity;
      uniform float uRippleScale;

      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying float vWave;

      void main() {
        float t = clamp(uTimeOfDay, 0.0, 1.0);

        // Animated pseudo-normal from overlapping harmonic waves
        vec2 p = vWorldPos.xz * 0.55 * uRippleScale;
        float nx = cos(p.x * 2.1 + uTime * 1.4) * 0.09 + sin((p.x + p.y) * 3.4 - uTime * 1.9) * 0.06;
        float nz = sin(p.y * 2.3 + uTime * 1.25) * 0.09 + cos((p.x - p.y) * 3.1 + uTime * 1.7) * 0.06;
        vec3 normal = normalize(vec3(nx, 1.0, nz));

        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.0);

        // Caustic shimmer bands
        float c1 = sin(p.x * 4.5 + sin(p.y * 3.5 + uTime * 1.1));
        float c2 = cos(p.y * 4.2 - cos(p.x * 3.2 - uTime * 0.9));
        float caustic = smoothstep(0.55, 1.0, (c1 * c2 + 1.0) * 0.5) * 0.2;

        // Sky reflection tint morphs golden at sunset
        vec3 reflectDay = vec3(0.76, 0.88, 0.92);
        vec3 reflectSet = vec3(0.98, 0.68, 0.44);
        vec3 skyRef = mix(reflectDay, reflectSet, t);

        // Base water body
        float edgeDist = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        vec3 waterCol = mix(uDeep, uShallow, smoothstep(0.0, 0.45, edgeDist) * 0.55 + 0.35 + vWave * 4.0);
        waterCol += vec3(0.58, 0.95, 0.90) * caustic * (1.0 - t * 0.45);

        // Blend reflection
        waterCol = mix(waterCol, skyRef, fresnel * 0.62);

        // Crisp sun specular sparkle path
        vec3 halfVec = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(normal, halfVec), 0.0), 96.0);
        vec3 specCol = mix(vec3(1.0, 0.96, 0.85), vec3(1.0, 0.72, 0.42), t);
        waterCol += specCol * spec * 1.15;

        // Subtle delicate edge rim
        float rim = smoothstep(0.04, 0.0, edgeDist);
        waterCol = mix(waterCol, vec3(0.92, 0.96, 0.94), rim * 0.28);

        gl_FragColor = vec4(waterCol, uOpacity);
      }
    `,
  });
}
