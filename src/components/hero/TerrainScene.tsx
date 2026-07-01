'use client';

import { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Clouds, Cloud, Sky, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { createNoise2D } from 'simplex-noise';

// ─── Noise Helpers ──────────────────────────────────────────────────────────

function fbm(
  noise2D: ReturnType<typeof createNoise2D>,
  x: number,
  z: number,
  octaves: number,
  lacunarity: number,
  gain: number
): number {
  let value = 0;
  let amplitude = 1;
  let frequency = 1;
  let maxAmplitude = 0;

  for (let i = 0; i < octaves; i++) {
    value += amplitude * noise2D(x * frequency, z * frequency);
    maxAmplitude += amplitude;
    amplitude *= gain;
    frequency *= lacunarity;
  }

  return value / maxAmplitude;
}

// ─── Terrain Colors ─────────────────────────────────────────────────────────

function getTerrainColor(height: number, normalizedHeight: number): THREE.Color {
  const color = new THREE.Color();

  if (normalizedHeight < 0.15) {
    // Deep valleys - lush green
    color.set('#1a4d2e');
  } else if (normalizedHeight < 0.3) {
    // Low areas - rich green
    color.lerpColors(new THREE.Color('#1a4d2e'), new THREE.Color('#2D5A45'), (normalizedHeight - 0.15) / 0.15);
  } else if (normalizedHeight < 0.5) {
    // Mid elevation - forest
    color.lerpColors(new THREE.Color('#2D5A45'), new THREE.Color('#3a6b3a'), (normalizedHeight - 0.3) / 0.2);
  } else if (normalizedHeight < 0.65) {
    // Upper mid - transitioning to dry
    color.lerpColors(new THREE.Color('#3a6b3a'), new THREE.Color('#8B7355'), (normalizedHeight - 0.5) / 0.15);
  } else if (normalizedHeight < 0.8) {
    // High - rocky/brown
    color.lerpColors(new THREE.Color('#8B7355'), new THREE.Color('#9a8a70'), (normalizedHeight - 0.65) / 0.15);
  } else if (normalizedHeight < 0.92) {
    // Very high - sandy rock
    color.lerpColors(new THREE.Color('#9a8a70'), new THREE.Color('#D4C5A9'), (normalizedHeight - 0.8) / 0.12);
  } else {
    // Peaks - snow/sand caps
    color.lerpColors(new THREE.Color('#D4C5A9'), new THREE.Color('#e8dcc8'), (normalizedHeight - 0.92) / 0.08);
  }

  return color;
}

// ─── Procedural Terrain Mesh ────────────────────────────────────────────────

const TERRAIN_WIDTH = 60;
const TERRAIN_DEPTH = 60;
const SEGMENTS = 200;
const HEIGHT_SCALE = 8;
const NOISE_FREQ = 0.035;
const OCTAVES = 6;
const LACUNARITY = 2.1;
const GAIN = 0.45;

function ProceduralTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  const animProgressRef = useRef(0);
  const isAnimCompleteRef = useRef(false);

  const { geometry, targetHeights, minH, maxH } = useMemo(() => {
    const noise2D = createNoise2D();
    const geo = new THREE.PlaneGeometry(TERRAIN_WIDTH, TERRAIN_DEPTH, SEGMENTS, SEGMENTS);
    geo.rotateX(-Math.PI / 2);

    const positions = geo.attributes.position;
    const count = positions.count;
    const heights = new Float32Array(count);

    let mn = Infinity;
    let mx = -Infinity;

    for (let i = 0; i < count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);

      let h = fbm(noise2D, x * NOISE_FREQ, z * NOISE_FREQ, OCTAVES, LACUNARITY, GAIN);

      // Ridge noise for mountain ridges
      const ridge = 1 - Math.abs(fbm(noise2D, x * NOISE_FREQ * 1.5 + 100, z * NOISE_FREQ * 1.5 + 100, 4, 2.2, 0.5));
      h = h * 0.7 + ridge * 0.3;

      // Edge falloff - makes terrain edges lower
      const dx = x / (TERRAIN_WIDTH * 0.5);
      const dz = z / (TERRAIN_DEPTH * 0.5);
      const distFromCenter = Math.sqrt(dx * dx + dz * dz);
      const edgeFalloff = Math.max(0, 1 - Math.pow(distFromCenter * 0.85, 3));

      h *= edgeFalloff;
      h *= HEIGHT_SCALE;

      heights[i] = h;
      if (h < mn) mn = h;
      if (h > mx) mx = h;

      // Start flat
      positions.setY(i, 0);
    }

    // Colors based on elevation
    const colors = new Float32Array(count * 3);
    const range = mx - mn || 1;

    for (let i = 0; i < count; i++) {
      const normalizedH = (heights[i] - mn) / range;
      const color = getTerrainColor(heights[i], normalizedH);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();

    return { geometry: geo, targetHeights: heights, minH: mn, maxH: mx };
  }, []);

  useFrame((_, delta) => {
    if (isAnimCompleteRef.current || !meshRef.current) return;

    animProgressRef.current = Math.min(1, animProgressRef.current + delta * 0.5);
    const t = easeOutExpo(animProgressRef.current);

    const positions = geometry.attributes.position;
    const count = positions.count;

    for (let i = 0; i < count; i++) {
      positions.setY(i, targetHeights[i] * t);
    }

    positions.needsUpdate = true;
    geometry.computeVertexNormals();

    if (animProgressRef.current >= 1) {
      isAnimCompleteRef.current = true;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} receiveShadow castShadow>
      <meshStandardMaterial
        vertexColors
        roughness={0.85}
        metalness={0.05}
        flatShading={false}
      />
    </mesh>
  );
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

// ─── Floating Particles ────────────────────────────────────────────────────

function FloatingParticles({ count = 300 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = Math.random() * 15 + 1;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;

      vel[i * 3] = (Math.random() - 0.5) * 0.3;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.1;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }

    return { positions: pos, velocities: vel };
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    for (let i = 0; i < count; i++) {
      arr[i * 3] += velocities[i * 3] * delta;
      arr[i * 3 + 1] += velocities[i * 3 + 1] * delta + Math.sin(Date.now() * 0.001 + i) * 0.002;
      arr[i * 3 + 2] += velocities[i * 3 + 2] * delta;

      // Wrap around
      if (Math.abs(arr[i * 3]) > 25) arr[i * 3] *= -0.9;
      if (arr[i * 3 + 1] > 16) arr[i * 3 + 1] = 1;
      if (arr[i * 3 + 1] < 0.5) arr[i * 3 + 1] = 15;
      if (Math.abs(arr[i * 3 + 2]) > 25) arr[i * 3 + 2] *= -0.9;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#FFD4A0"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ─── Dynamic Sun Light ──────────────────────────────────────────────────────

function SunLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const angleRef = useRef(0);

  useFrame((_, delta) => {
    if (!lightRef.current) return;
    angleRef.current += delta * 0.05;
    const x = Math.cos(angleRef.current) * 40;
    const z = Math.sin(angleRef.current) * 40;
    lightRef.current.position.set(x, 35, z);
  });

  return (
    <directionalLight
      ref={lightRef}
      position={[30, 35, 20]}
      intensity={2.2}
      color="#FFE4C4"
      castShadow
      shadow-mapSize-width={2048}
      shadow-mapSize-height={2048}
      shadow-camera-far={100}
      shadow-camera-left={-40}
      shadow-camera-right={40}
      shadow-camera-top={40}
      shadow-camera-bottom={-40}
      shadow-bias={-0.001}
    />
  );
}

// ─── Volumetric Clouds ──────────────────────────────────────────────────────

function AtmosphericClouds() {
  return (
    <Clouds material={THREE.MeshLambertMaterial} limit={200}>
      <Cloud
        bounds={[30, 4, 8]}
        segments={30}
        volume={10}
        opacity={0.4}
        speed={0.15}
        color="#ffffff"
        position={[0, 18, 0]}
      />
      <Cloud
        bounds={[25, 3, 6]}
        segments={25}
        volume={8}
        opacity={0.3}
        speed={0.1}
        color="#ffe8d0"
        position={[-15, 21, -10]}
      />
      <Cloud
        bounds={[20, 3, 5]}
        segments={20}
        volume={6}
        opacity={0.35}
        speed={0.12}
        color="#fff0e0"
        position={[12, 23, 8]}
      />
    </Clouds>
  );
}

// ─── Auto-Rotating Camera ───────────────────────────────────────────────────

function AutoRotateCamera() {
  return (
    <OrbitControls
      autoRotate
      autoRotateSpeed={0.3}
      enableZoom={false}
      enablePan={false}
      enableRotate={false}
      maxPolarAngle={Math.PI / 2.5}
      minPolarAngle={Math.PI / 4}
    />
  );
}

// ─── Scene Content (inside Canvas) ──────────────────────────────────────────

function SceneContent() {
  return (
    <>
      {/* Camera controls */}
      <AutoRotateCamera />

      {/* Lighting */}
      <ambientLight intensity={0.4} color="#b8c4d4" />
      <SunLight />
      <hemisphereLight
        color="#87CEEB"
        groundColor="#2D5A45"
        intensity={0.3}
      />

      {/* Sky */}
      <Sky
        distance={450000}
        sunPosition={[30, 35, 20]}
        inclination={0.52}
        azimuth={0.25}
        rayleigh={0.5}
        turbidity={8}
        mieCoefficient={0.005}
        mieDirectionalG={0.8}
      />

      {/* Stars (subtle, for depth) */}
      <Stars
        radius={100}
        depth={50}
        count={1000}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Terrain */}
      <ProceduralTerrain />

      {/* Clouds */}
      <AtmosphericClouds />

      {/* Particles */}
      <FloatingParticles count={250} />

      {/* Fog */}
      <fog attach="fog" args={['#c8d8e8', 40, 90]} />
    </>
  );
}

// ─── Main Export ────────────────────────────────────────────────────────────

export default function TerrainScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        frameloop="always"
        shadows
        dpr={[1, 1.5]}
        camera={{
          position: [30, 22, 30],
          fov: 50,
          near: 0.1,
          far: 500,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        style={{ background: 'linear-gradient(180deg, #1B1464 0%, #FF6B35 40%, #FFD4A0 100%)' }}
      >
        <SceneContent />
      </Canvas>
    </div>
  );
}
