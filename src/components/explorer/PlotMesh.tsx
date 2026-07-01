'use client';

import { useRef, useMemo, useState, useCallback } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { type PlotData, type PlotStatus, COLORS } from '@/types/property';

// ─── Props ──────────────────────────────────────────────────────────────────

interface PlotMeshProps {
  plot: PlotData;
  isSelected: boolean;
  viewMode: 'satellite' | 'masterplan' | 'terrain' | 'night';
  onClick: (plot: PlotData) => void;
}

// ─── Status Color Map ───────────────────────────────────────────────────────

const STATUS_COLOR_MAP: Record<PlotStatus, string> = {
  available: COLORS.plot.available,
  sold: COLORS.plot.sold,
  reserved: COLORS.plot.reserved,
};

const STATUS_EMISSIVE_MAP: Record<PlotStatus, string> = {
  available: '#1a3a28',
  sold: '#4a2a0a',
  reserved: '#6a5530',
};

// ─── Plot Mesh Component ────────────────────────────────────────────────────

export default function PlotMesh({ plot, isSelected, viewMode, onClick }: PlotMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const borderRef = useRef<THREE.LineSegments>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const [isHovered, setIsHovered] = useState(false);
  const targetElevation = useRef(0);
  const currentElevation = useRef(0);

  // Scale dimensions from feet to scene units (rough mapping)
  const scaleW = plot.dimensions.width * 0.02;
  const scaleD = plot.dimensions.depth * 0.02;

  // Colors based on view mode
  const plotColor = useMemo(() => {
    if (viewMode === 'night') return '#1a2a4a';
    if (viewMode === 'terrain') {
      // Heat map based on price
      const t = Math.min(1, plot.price / 15_000_000);
      const color = new THREE.Color();
      color.lerpColors(new THREE.Color('#2D5A45'), new THREE.Color('#FF6B35'), t);
      return '#' + color.getHexString();
    }
    if (viewMode === 'masterplan') return 'transparent';
    return STATUS_COLOR_MAP[plot.status];
  }, [viewMode, plot.status, plot.price]);

  const borderColor = useMemo(() => {
    if (isSelected) return COLORS.gold;
    if (isHovered) return '#ffffff';
    if (viewMode === 'masterplan') return '#ffffff';
    if (viewMode === 'night') return COLORS.night.softBlue;
    return '#ffffff60';
  }, [isSelected, isHovered, viewMode]);

  // Border geometry
  const borderGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    const hw = scaleW / 2;
    const hd = scaleD / 2;
    shape.moveTo(-hw, -hd);
    shape.lineTo(hw, -hd);
    shape.lineTo(hw, hd);
    shape.lineTo(-hw, hd);
    shape.lineTo(-hw, -hd);

    const points = shape.getPoints(4);
    const geo = new THREE.BufferGeometry().setFromPoints(
      points.map((p) => new THREE.Vector3(p.x, 0, p.y))
    );
    return geo;
  }, [scaleW, scaleD]);

  // Animation
  useFrame((_, delta) => {
    targetElevation.current = isHovered || isSelected ? 0.25 : 0;
    currentElevation.current = THREE.MathUtils.lerp(
      currentElevation.current,
      targetElevation.current,
      delta * 8
    );

    if (meshRef.current) {
      meshRef.current.position.y = plot.position[1] + currentElevation.current;
    }
    if (borderRef.current) {
      borderRef.current.position.y = plot.position[1] + currentElevation.current + 0.02;
    }
    if (glowRef.current) {
      glowRef.current.position.y = plot.position[1] + currentElevation.current - 0.01;
      const glowScale = isSelected ? 1.15 : isHovered ? 1.08 : 1;
      glowRef.current.scale.lerp(new THREE.Vector3(glowScale, 1, glowScale), delta * 6);
      const mat = glowRef.current.material as THREE.MeshBasicMaterial;
      const targetOpacity = isSelected ? 0.35 : isHovered ? 0.2 : 0;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, delta * 6);
    }
  });

  const handleClick = useCallback(
    (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onClick(plot);
    },
    [onClick, plot]
  );

  const handlePointerOver = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setIsHovered(true);
    document.body.style.cursor = 'pointer';
  }, []);

  const handlePointerOut = useCallback(() => {
    setIsHovered(false);
    document.body.style.cursor = 'default';
  }, []);

  const isWireframe = viewMode === 'masterplan';
  const opacity = viewMode === 'masterplan' ? 0.15 : viewMode === 'night' ? 0.7 : 0.8;

  return (
    <group position={[plot.position[0], 0, plot.position[2]]}>
      {/* Main plot surface */}
      <mesh
        ref={meshRef}
        position={[0, plot.position[1], 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        receiveShadow
      >
        <planeGeometry args={[scaleW, scaleD]} />
        <meshStandardMaterial
          color={plotColor}
          transparent
          opacity={opacity}
          wireframe={isWireframe}
          roughness={0.7}
          metalness={0.1}
          emissive={isSelected ? COLORS.gold : isHovered ? '#ffffff' : STATUS_EMISSIVE_MAP[plot.status]}
          emissiveIntensity={isSelected ? 0.3 : isHovered ? 0.15 : 0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Glow underneath */}
      <mesh
        ref={glowRef}
        position={[0, plot.position[1] - 0.01, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[scaleW * 1.2, scaleD * 1.2]} />
        <meshBasicMaterial
          color={isSelected ? COLORS.gold : '#ffffff'}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Animated border */}
      <lineSegments
        ref={borderRef}
        geometry={borderGeometry}
        position={[0, plot.position[1] + 0.02, 0]}
      >
        <lineBasicMaterial
          color={borderColor}
          linewidth={1}
          transparent
          opacity={isSelected || isHovered ? 1 : 0.5}
        />
      </lineSegments>

      {/* Plot label */}
      <Billboard
        position={[0, plot.position[1] + 0.8 + currentElevation.current, 0]}
        follow
        lockX={false}
        lockY={false}
        lockZ={false}
      >
        <Text
          fontSize={0.25}
          color={isSelected ? COLORS.gold : viewMode === 'night' ? COLORS.night.softBlue : '#ffffff'}
          anchorX="center"
          anchorY="bottom"
          outlineWidth={0.02}
          outlineColor="#000000"
          font={undefined}
        >
          {plot.plotNumber}
        </Text>
        {(viewMode === 'masterplan' || isSelected) && (
          <Text
            fontSize={0.14}
            color="#ffffff99"
            anchorX="center"
            anchorY="top"
            position={[0, -0.05, 0]}
            font={undefined}
          >
            {plot.area} sq ft
          </Text>
        )}
      </Billboard>

      {/* Night mode point light */}
      {viewMode === 'night' && plot.status === 'available' && (
        <pointLight
          position={[0, plot.position[1] + 1.5, 0]}
          color={COLORS.night.softBlue}
          intensity={1.5}
          distance={4}
          decay={2}
        />
      )}
    </group>
  );
}
