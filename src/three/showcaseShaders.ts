import * as THREE from 'three';

export function createGridFloorMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uGridOffset: { value: 0 },
      uVelocity: { value: 0 },
      uOverlayDim: { value: 1 },
    },
    vertexShader: `
      uniform float uTime;
      uniform float uVelocity;
      varying vec2 vWorldXZ;
      varying float vDist;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);

        // Subtle organic horizon ripple & reactive scroll wave
        float ripple = sin(worldPos.x * 0.28 + uTime * 0.65) * cos(worldPos.z * 0.24 - uTime * 0.45) * 0.11;
        float velWave = sin(worldPos.x * 0.42 - uTime * 1.4) * clamp(abs(uVelocity), 0.0, 1.5) * 0.14;
        worldPos.y += ripple + velWave;

        vWorldXZ = worldPos.xz;
        vec4 mvPos = viewMatrix * worldPos;
        vDist = length(mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform float uGridOffset;
      uniform float uOverlayDim;
      varying vec2 vWorldXZ;
      varying float vDist;

      void main() {
        // Scroll grid smoothly with carousel offset
        vec2 coord = vec2(vWorldXZ.x + uGridOffset * 2.4, vWorldXZ.y) * 0.72;
        vec2 grid = abs(fract(coord - 0.5) - 0.5) / max(fwidth(coord), vec2(0.0005));
        float line = min(grid.x, grid.y);
        float gridAlpha = 1.0 - min(line, 1.0);

        // Smooth distance fog fade into #000000 void
        float radialFade = 1.0 - smoothstep(4.5, 29.0, vDist);
        float nearFade = smoothstep(0.6, 2.8, vDist);
        float alpha = gridAlpha * radialFade * nearFade * 0.26 * uOverlayDim;

        if (alpha < 0.003) discard;
        gl_FragColor = vec4(vec3(0.86, 0.87, 0.9), alpha);
      }
    `,
  });
}

export function createShowcaseCardMaterial(texture: THREE.Texture): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    side: THREE.DoubleSide,
    uniforms: {
      uMap: { value: texture },
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uWorldX: { value: 0 },
      uHover: { value: 0 },
      uFocusWeight: { value: 1 },
      uOverlayDim: { value: 1 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    },
    vertexShader: `
      uniform float uTime;
      uniform float uVelocity;
      uniform float uWorldX;
      uniform float uHover;
      uniform float uFocusWeight;
      uniform vec2 uPointer;

      varying vec2 vUv;
      varying float vCurveSlope;

      void main() {
        vUv = uv;
        vec3 pos = position;

        // Cylindrical showcase curvature around gallery center
        float absWorldX = uWorldX + pos.x;
        float arcAngle = absWorldX * 0.11;
        pos.z -= (arcAngle * arcAngle) * 1.15;

        // Scroll-velocity ribbon / flag wave curl (ref-jesper-low.png)
        float vel = clamp(uVelocity, -1.6, 1.6);
        float wavePhase = (uv.x - 0.5) * 3.14159265;
        float flagCurl = sin(wavePhase * 1.25 - sign(vel) * 0.65) * vel * 0.52;
        float secondaryRipple = sin(uv.x * 5.2 + uTime * 2.2) * abs(vel) * 0.14;
        float edgeSkew = (uv.x - 0.5) * (uv.y - 0.5) * vel * 0.42;

        pos.z += flagCurl + secondaryRipple;
        pos.y += (uv.x - 0.5) * vel * 0.22 + edgeSkew;
        pos.x -= abs(vel) * 0.14 * sin(uv.y * 3.14159265);

        // Subtle interactive pointer parallax + hover lift
        float hoverTiltX = uPointer.y * 0.08 * uFocusWeight;
        float hoverTiltY = uPointer.x * 0.11 * uFocusWeight;
        pos.z += (uv.x - 0.5) * hoverTiltY + (uv.y - 0.5) * hoverTiltX;
        pos.z += uHover * 0.14;

        // Quiet ambient vertical float
        pos.y += sin(uTime * 1.1 + uWorldX * 0.4) * 0.025;

        vCurveSlope = cos(wavePhase * 1.25) * vel + (uv.x - 0.5) * abs(vel);

        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uVelocity;
      uniform float uHover;
      uniform float uFocusWeight;
      uniform float uOverlayDim;

      varying vec2 vUv;
      varying float vCurveSlope;

      float roundedRectSDF(vec2 uv, vec2 size, float radius) {
        vec2 centered = (uv - 0.5) * size;
        vec2 q = abs(centered) - (size * 0.5 - vec2(radius));
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
      }

      void main() {
        // Aspect ratio 1.654 : 1 -> smooth circular corners
        float dist = roundedRectSDF(vUv, vec2(1.654, 1.0), 0.042);
        float alphaEdge = 1.0 - smoothstep(-0.003, 0.004, dist);
        if (alphaEdge < 0.01) discard;

        // Subtle chromatic aberration proportional to motion speed
        float chromaShift = clamp(abs(uVelocity), 0.0, 1.4) * 0.0075;
        float r = texture2D(uMap, vUv + vec2(chromaShift, 0.0)).r;
        float g = texture2D(uMap, vUv).g;
        float b = texture2D(uMap, vUv - vec2(chromaShift, 0.0)).b;
        vec3 texColor = vec3(r, g, b);

        // Specular sheen sweep on curved crest (ref-jesper-low.png)
        float sheenBand = smoothstep(0.15, 0.72, 1.0 - abs(vUv.x - 0.46 + vCurveSlope * 0.18));
        float sheenStrength = clamp(abs(uVelocity), 0.0, 1.2) * 0.28 + uHover * 0.06;
        texColor += vec3(1.0, 0.98, 0.94) * sheenBand * sheenStrength;

        // Dim peripheral neighbor cards slightly so active center stands forward
        float brightness = mix(0.58, 1.0, uFocusWeight) * uOverlayDim;
        texColor *= brightness;

        // Very crisp hairline rim around rounded plane
        float rim = smoothstep(-0.008, -0.001, dist) * (1.0 - smoothstep(-0.001, 0.003, dist));
        texColor += vec3(0.24) * rim * uOverlayDim;

        gl_FragColor = vec4(texColor, alphaEdge * uOverlayDim);
      }
    `,
  });
}

export function createRefractiveLensMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uOpacity: { value: 0 },
      uMode: { value: 0 }, // 0 = hidden, 1 = profile golden ring, 2 = full chromatic portal
    },
    vertexShader: `
      uniform float uTime;
      uniform float uMode;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vUv = uv;
        vec3 pos = position;

        // Organic harmonic breathing on Full portal mode vs refined ring on Profile
        float portalBlend = smoothstep(1.2, 2.0, uMode);
        float angle = atan(pos.y, pos.x);
        float harmonic = sin(angle * 3.0 + uTime * 0.85) * 0.18 + cos(angle * 2.0 - uTime * 0.6) * 0.14;
        pos.xy += normalize(pos.xy + vec2(0.0001)) * harmonic * portalBlend;

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uOpacity;
      uniform float uMode;

      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        if (uOpacity < 0.01) discard;

        vec3 viewDir = normalize(vViewPos);
        vec3 normal = normalize(vNormalView);
        float ndotv = clamp(abs(dot(normal, viewDir)), 0.0, 1.0);
        float fresnel = pow(1.0 - ndotv, 2.1);

        // Animated studio light streaks circling the torus lens
        float streakA = pow(max(0.0, sin(vUv.x * 12.566 + uTime * 0.55 + normal.y * 2.5)), 6.0);
        float streakB = pow(max(0.0, cos(vUv.x * 6.283 - uTime * 0.35 + normal.x * 2.0)), 4.0);

        // Mode 1: Warm amber/gold/chrome refractive studio torus (ref-jesper-profile.png)
        vec3 goldBase = vec3(0.06, 0.05, 0.04);
        vec3 goldHighlight = mix(vec3(0.92, 0.58, 0.25), vec3(1.0, 0.94, 0.84), streakA);
        vec3 rimMetal = vec3(0.75, 0.78, 0.85) * pow(fresnel, 3.2) * 0.55;
        vec3 profileColor = goldBase + goldHighlight * (pow(fresnel, 1.35) * 1.25 + streakB * 0.65) + rimMetal;

        // Mode 2: Subtle chromatic-aberration dark portal edge (ref-jesper-full2.png)
        float chromaR = smoothstep(0.32, 0.92, fresnel + 0.09 * sin(vUv.x * 12.0 + uTime));
        float chromaG = smoothstep(0.36, 0.95, fresnel);
        float chromaB = smoothstep(0.40, 0.98, fresnel - 0.09 * sin(vUv.x * 12.0 + uTime));
        vec3 fullColor = vec3(chromaR * 0.95, chromaG * 0.68, chromaB * 0.42) * 0.85 + vec3(0.35, 0.54, 0.95) * pow(fresnel, 2.8) * 0.7;

        float portalBlend = smoothstep(1.2, 2.0, uMode);
        vec3 color = mix(profileColor, fullColor, portalBlend);
        float alpha = clamp((fresnel * 1.05 + streakA * 0.4 + 0.14) * uOpacity, 0.0, 0.98);

        gl_FragColor = vec4(color, alpha);
      }
    `,
  });
}
