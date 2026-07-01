'use client';

import { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sky, Stars, Grid, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { createNoise2D } from 'simplex-noise';
import PlotMesh from './PlotMesh';
import type { PlotData, ViewMode } from '@/types/property';

// ─── Sample Plot Data ───────────────────────────────────────────────────────

const SAMPLE_PLOTS: PlotData[] = [
  {
    id: 'p1', plotNumber: 'A-101', position: [-10, 0.6, -8],
    dimensions: { width: 40, depth: 60 }, area: 2400, price: 7_200_000,
    pricePerSqFt: 3000, status: 'available', facing: 'North',
    features: ['Corner Plot', 'Park View', 'Wide Road'], zone: 'Zone A - Premium',
  },
  {
    id: 'p2', plotNumber: 'A-102', position: [-6, 0.5, -8],
    dimensions: { width: 30, depth: 50 }, area: 1500, price: 4_500_000,
    pricePerSqFt: 3000, status: 'available', facing: 'North',
    features: ['Park View'], zone: 'Zone A - Premium',
  },
  {
    id: 'p3', plotNumber: 'A-103', position: [-2, 0.7, -8],
    dimensions: { width: 35, depth: 55 }, area: 1925, price: 5_775_000,
    pricePerSqFt: 3000, status: 'sold', facing: 'North-East',
    features: ['Corner Plot', 'Garden Facing'], zone: 'Zone A - Premium',
  },
  {
    id: 'p4', plotNumber: 'B-201', position: [4, 0.4, -5],
    dimensions: { width: 50, depth: 60 }, area: 3000, price: 7_500_000,
    pricePerSqFt: 2500, status: 'available', facing: 'East',
    features: ['Extra Large', 'Lake View', 'Premium Location'], zone: 'Zone B - Lake View',
  },
  {
    id: 'p5', plotNumber: 'B-202', position: [9, 0.5, -5],
    dimensions: { width: 40, depth: 50 }, area: 2000, price: 5_000_000,
    pricePerSqFt: 2500, status: 'reserved', facing: 'East',
    features: ['Lake View'], zone: 'Zone B - Lake View',
  },
  {
    id: 'p6', plotNumber: 'B-203', position: [4, 0.35, -1],
    dimensions: { width: 35, depth: 45 }, area: 1575, price: 3_937_500,
    pricePerSqFt: 2500, status: 'available', facing: 'South-East',
    features: ['Lake View', 'Garden Facing'], zone: 'Zone B - Lake View',
  },
  {
    id: 'p7', plotNumber: 'C-301', position: [-10, 0.55, 2],
    dimensions: { width: 45, depth: 55 }, area: 2475, price: 5_443_500,
    pricePerSqFt: 2200, status: 'available', facing: 'South',
    features: ['Wide Road', 'Near Clubhouse'], zone: 'Zone C - Central',
  },
  {
    id: 'p8', plotNumber: 'C-302', position: [-5, 0.45, 2],
    dimensions: { width: 30, depth: 40 }, area: 1200, price: 2_640_000,
    pricePerSqFt: 2200, status: 'sold', facing: 'South',
    features: ['Near Clubhouse'], zone: 'Zone C - Central',
  },
  {
    id: 'p9', plotNumber: 'C-303', position: [-1, 0.5, 2],
    dimensions: { width: 40, depth: 50 }, area: 2000, price: 4_400_000,
    pricePerSqFt: 2200, status: 'reserved', facing: 'South-West',
    features: ['Corner Plot', 'Near Clubhouse', 'Wide Road'], zone: 'Zone C - Central',
  },
  {
    id: 'p10', plotNumber: 'D-401', position: [-8, 0.6, 7],
    dimensions: { width: 55, depth: 65 }, area: 3575, price: 10_725_000,
    pricePerSqFt: 3000, status: 'available', facing: 'West',
    features: ['Villa Plot', 'Hilltop', 'Panoramic View'], zone: 'Zone D - Hilltop',
  },
  {
    id: 'p11', plotNumber: 'D-402', position: [-2, 0.65, 7],
    dimensions: { width: 50, depth: 60 }, area: 3000, price: 9_000_000,
    pricePerSqFt: 3000, status: 'sold', facing: 'North-West',
    features: ['Villa Plot', 'Hilltop'], zone: 'Zone D - Hilltop',
  },
  {
    id: 'p12', plotNumber: 'D-403', position: [5, 0.5, 7],
    dimensions: { width: 45, depth: 55 }, area: 2475, price: 7_425_000,
    pricePerSqFt: 3000, status: 'available', facing: 'West',
    features: ['Hilltop', 'Sunset View', 'Wide Road'], zone: 'Zone D - Hilltop',
  },
];

// ─── Terrain Generation Helpers ─────────────────────────────────────────────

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

function getTerrainColor(normalizedHeight: number, viewMode: ViewMode): THREE.Color {
  const color = new THREE.Color();

  if (viewMode === 'night') {
    color.lerpColors(new THREE.Color('#050810'), new THREE.Color('#0a1525'), normalizedHeight);
    return color;
  }

  if (viewMode === 'terrain') {
    // Elevation heat map
    if (normalizedHeight < 0.2) {
      color.lerpColors(new THREE.Color('#1a6b3a'), new THREE.Color('#2ecc71'), normalizedHeight / 0.2);
    } else if (normalizedHeight < 0.5) {
      color.lerpColors(new THREE.Color('#2ecc71'), new THREE.Color('#f1c40f'), (normalizedHeight - 0.2) / 0.3);
    } else if (normalizedHeight < 0.75) {
      color.lerpColors(new THREE.Color('#f1c40f'), new THREE.Color('#e74c3c'), (normalizedHeight - 0.5) / 0.25);
    } else {
      color.lerpColors(new THREE.Color('#e74c3c'), new THREE.Color('#8e44ad'), (normalizedHeight - 0.75) / 0.25);
    }
    return color;
  }

  // Satellite / masterplan - natural colors
  if (normalizedHeight < 0.15) {
    color.set('#1a4d2e');
  } else if (normalizedHeight < 0.3) {
    color.lerpColors(new THREE.Color('#1a4d2e'), new THREE.Color('#2D5A45'), (normalizedHeight - 0.15) / 0.15);
  } else if (normalizedHeight < 0.5) {
    color.lerpColors(new THREE.Color('#2D5A45'), new THREE.Color('#3a6b3a'), (normalizedHeight - 0.3) / 0.2);
  } else if (normalizedHeight < 0.7) {
    color.lerpColors(new THREE.Color('#3a6b3a'), new THREE.Color('#8B7355'), (normalizedHeight - 0.5) / 0.2);
  } else {
    color.lerpColors(new THREE.Color('#8B7355'), new THREE.Color('#D4C5A9'), (normalizedHeight - 0.7) / 0.3);
  }
  return color;
}

// ─── Explorer Terrain ───────────────────────────────────────────────────────

const TERRAIN_SIZE = 40;
const SEGMENTS = 180;
const HEIGHT_SCALE = 3;

function ExplorerTerrain({ viewMode }: { viewMode: ViewMode }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const noise2D = createNoise2D(() => 0.42);
    const geo = new THREE.PlaneGeometry(TERRAIN_SIZE, TERRAIN_SIZE, SEGMENTS, SEGMENTS);
    geo.rotateX(-Math.PI / 2);

    const positions = geo.attributes.position;
    const count = positions.count;
    const heights: number[] = [];

    let minH = Infinity;
    let maxH = -Infinity;

    for (let i = 0; i < count; i++) {
      const x = positions.getX(i);
      const z = positions.getZ(i);

      let h = fbm(noise2D, x * 0.04, z * 0.04, 5, 2.0, 0.45);

      // Gentle rolling hills
      const dx = x / (TERRAIN_SIZE * 0.5);
      const dz = z / (TERRAIN_SIZE * 0.5);
      const dist = Math.sqrt(dx * dx + dz * dz);
      const falloff = Math.max(0, 1 - dist * 0.8);

      h *= falloff * HEIGHT_SCALE;
      positions.setY(i, h);
      heights.push(h);

      if (h < minH) minH = h;
      if (h > maxH) maxH = h;
    }

    // Vertex colors
    const range = maxH - minH || 1;
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const nH = (heights[i] - minH) / range;
      const col = getTerrainColor(nH, viewMode);
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    return geo;
  }, [viewMode]);

  return (
    <mesh ref={meshRef} geometry={geometry} receiveShadow>
      <meshStandardMaterial
        vertexColors
        roughness={viewMode === 'night' ? 0.95 : 0.8}
        metalness={0.05}
        wireframe={viewMode === 'masterplan'}
        flatShading={false}
      />
    </mesh>
  );
}

// ─── Grid Overlay (Master Plan) ─────────────────────────────────────────────

function MasterPlanGrid({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <Grid
      position={[0, 0.05, 0]}
      args={[40, 40]}
      cellSize={2}
      cellThickness={0.5}
      cellColor="#ffffff"
      sectionSize={10}
      sectionThickness={1}
      sectionColor="#C9A96E"
      fadeDistance={60}
      fadeStrength={1}
      fadeFrom={0}
      infiniteGrid={false}
      followCamera={false}
    />
  );
}

// ─── Compass ────────────────────────────────────────────────────────────────

function Compass() {
  const { camera } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    // Keep compass oriented to north
    groupRef.current.rotation.y = -camera.rotation.y;
  });

  return null; // Compass rendered as HTML overlay below
}

// ─── Lighting by View Mode ──────────────────────────────────────────────────

function SceneLighting({ viewMode }: { viewMode: ViewMode }) {
  if (viewMode === 'night') {
    return (
      <>
        <ambientLight intensity={0.08} color="#1a2a4a" />
        <directionalLight
          position={[10, 15, 10]}
          intensity={0.15}
          color="#4a6fa5"
        />
        <pointLight position={[0, 8, 0]} intensity={0.5} color="#4a6fa5" distance={30} />
        <hemisphereLight color="#0a1525" groundColor="#000000" intensity={0.1} />
      </>
    );
  }

  return (
    <>
      <ambientLight intensity={0.45} color="#c8d8e8" />
      <directionalLight
        position={[25, 30, 20]}
        intensity={2.0}
        color="#FFE4C4"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={80}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.001}
      />
      <hemisphereLight color="#87CEEB" groundColor="#2D5A45" intensity={0.25} />
    </>
  );
}

// ─── Scene Content ──────────────────────────────────────────────────────────

interface SceneContentProps {
  viewMode: ViewMode;
  selectedPlotId: string | null;
  onPlotClick: (plot: PlotData) => void;
}

function SceneContent({ viewMode, selectedPlotId, onPlotClick }: SceneContentProps) {
  const handlePlotClick = useCallback(
    (plot: PlotData) => {
      onPlotClick(plot);
    },
    [onPlotClick]
  );

  return (
    <>
      {/* Camera controls */}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={Math.PI / 8}
        minDistance={8}
        maxDistance={50}
        enablePan
        panSpeed={0.8}
      />

      {/* Lighting */}
      <SceneLighting viewMode={viewMode} />

      {/* Sky */}
      {viewMode !== 'night' ? (
        <Sky
          distance={450000}
          sunPosition={[25, 30, 20]}
          inclination={0.52}
          azimuth={0.25}
          rayleigh={0.5}
          turbidity={8}
        />
      ) : (
        <Stars
          radius={100}
          depth={50}
          count={3000}
          factor={4}
          saturation={0.3}
          fade
          speed={0.3}
        />
      )}

      {/* Terrain */}
      <ExplorerTerrain viewMode={viewMode} />

      {/* Grid for masterplan */}
      <MasterPlanGrid visible={viewMode === 'masterplan'} />

      {/* Plots */}
      {SAMPLE_PLOTS.map((plot) => (
        <PlotMesh
          key={plot.id}
          plot={plot}
          isSelected={selectedPlotId === plot.id}
          viewMode={viewMode}
          onClick={handlePlotClick}
        />
      ))}

      {/* Compass */}
      <Compass />

      {/* Fog */}
      {viewMode === 'night' ? (
        <fog attach="fog" args={['#050810', 30, 70]} />
      ) : (
        <fog attach="fog" args={['#c8d8e8', 50, 100]} />
      )}
    </>
  );
}

// ─── Props ──────────────────────────────────────────────────────────────────

interface LandExplorerProps {
  viewMode: ViewMode;
  selectedPlotId: string | null;
  onPlotSelect: (plot: PlotData) => void;
}

// ─── Main Export ────────────────────────────────────────────────────────────

export default function LandExplorer({ viewMode, selectedPlotId, onPlotSelect }: LandExplorerProps) {
  const bgColor = viewMode === 'night' ? '#050810' : '#87CEEB';

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        frameloop="always"
        shadows={viewMode !== 'night'}
        dpr={[1, 1.5]}
        camera={{
          position: [20, 18, 20],
          fov: 50,
          near: 0.1,
          far: 300,
        }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: viewMode === 'night' ? 0.8 : 1.1,
        }}
        style={{ background: bgColor }}
      >
        <SceneContent
          viewMode={viewMode}
          selectedPlotId={selectedPlotId}
          onPlotClick={onPlotSelect}
        />
      </Canvas>

      {/* HTML Compass overlay */}
      <div className="absolute top-6 right-6 z-20">
        <div className="w-14 h-14 rounded-full backdrop-blur-xl bg-black/30 border border-white/10 flex items-center justify-center">
          <div className="relative w-10 h-10">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[#C9A96E] text-xs font-bold absolute -top-0.5">N</span>
              <span className="text-white/40 text-[10px] absolute -bottom-0.5">S</span>
              <span className="text-white/40 text-[10px] absolute -right-0.5">E</span>
              <span className="text-white/40 text-[10px] absolute -left-0.5">W</span>
            </div>
            <svg viewBox="0 0 40 40" className="w-full h-full">
              <path d="M20 5 L23 18 L20 15 L17 18 Z" fill="#C9A96E" />
              <path d="M20 35 L23 22 L20 25 L17 22 Z" fill="#ffffff40" />
            </svg>
          </div>
        </div>
      </div>

      {/* Plot status legend */}
      <div className="absolute bottom-24 left-6 z-20">
        <div className="backdrop-blur-xl bg-black/30 border border-white/10 rounded-2xl px-4 py-3 space-y-2">
          <p className="text-white/40 text-[10px] uppercase tracking-widest mb-2">Legend</p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-[#2D5A45]" />
            <span className="text-white/70 text-xs">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-[#8B4513]" />
            <span className="text-white/70 text-xs">Sold</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-[#C9A96E]" />
            <span className="text-white/70 text-xs">Reserved</span>
          </div>
        </div>
      </div>
    </div>
  );
}
