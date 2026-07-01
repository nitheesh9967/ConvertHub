import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

// 1. DOCUMENT SCENE: Word converting to PDF
function DocumentScene() {
  const docRef = useRef();
  const pdfRef = useRef();
  const particleRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Bob documents up and down slightly out of phase
    docRef.current.position.y = Math.sin(time * 2) * 0.15;
    pdfRef.current.position.y = Math.sin(time * 2 + Math.PI) * 0.15;
    
    // Rotate slightly
    docRef.current.rotation.y = Math.sin(time * 0.5) * 0.2;
    pdfRef.current.rotation.y = Math.cos(time * 0.5) * 0.2;

    // Animate the conversion particle between doc and pdf
    const progress = (time * 0.6) % 1;
    particleRef.current.position.x = -1.0 + progress * 2.0;
    particleRef.current.position.y = Math.sin(progress * Math.PI) * 0.4 + Math.sin(time * 2) * 0.1;
    particleRef.current.scale.setScalar(Math.sin(progress * Math.PI) * 0.12 + 0.02);
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Left Document: Word (Blue glassmorphic sheet) */}
      <group ref={docRef} position={[-1.0, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.9, 0.05]} />
          <meshPhysicalMaterial
            color="#2e86de"
            transmission={0.8}
            thickness={1.2}
            roughness={0.05}
            clearcoat={1.0}
            clearcoatRoughness={0.02}
            transparent={true}
            opacity={0.85}
          />
        </mesh>
        {/* Word Icon Tag */}
        <Text
          position={[0, 0, 0.03]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          DOC
        </Text>
      </group>

      {/* Connection arrow conduit */}
      <mesh position={[0, -0.2, -0.1]}>
        <cylinderGeometry args={[0.02, 0.02, 1.8, 8]} rotation={[0, 0, Math.PI / 2]} />
        <meshBasicMaterial color="#815bf0" transparent opacity={0.5} />
      </mesh>

      {/* Floating neon conversion particle with glow light */}
      <group ref={particleRef}>
        <mesh>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#00cec9" toneMapped={false} />
        </mesh>
        <pointLight color="#00cec9" intensity={1.5} distance={1.5} />
      </group>

      {/* Right Document: PDF (Red glassmorphic sheet) */}
      <group ref={pdfRef} position={[1.0, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.7, 0.9, 0.05]} />
          <meshPhysicalMaterial
            color="#ee5253"
            transmission={0.8}
            thickness={1.2}
            roughness={0.05}
            clearcoat={1.0}
            clearcoatRoughness={0.02}
            transparent={true}
            opacity={0.85}
          />
        </mesh>
        {/* PDF Icon Tag */}
        <Text
          position={[0, 0, 0.03]}
          fontSize={0.2}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          PDF
        </Text>
      </group>
    </group>
  );
}

// 2. IMAGE SCENE: Morphing shapes representing PNG -> JPG -> WEBP
function ImageScene() {
  const shapeRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    shapeRef.current.rotation.x = time * 0.6;
    shapeRef.current.rotation.y = time * 0.4;
    shapeRef.current.position.y = Math.sin(time * 2) * 0.1;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Morphing crystalline multi-shape */}
      <mesh ref={shapeRef} castShadow>
        <octahedronGeometry args={[0.8, 1]} />
        <meshPhysicalMaterial
          color="#10ac84"
          emissive="#10ac84"
          emissiveIntensity={0.9}
          transmission={0.8}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>

      {/* Orbiting format text rings */}
      <group rotation={[Math.PI / 6, 0, Math.PI / 6]}>
        <mesh>
          <torusGeometry args={[1.3, 0.008, 8, 32]} />
          <meshBasicMaterial color="#1dd1a1" transparent opacity={0.3} />
        </mesh>
      </group>

      <Text position={[-1.2, 0.5, 0]} fontSize={0.15} color="#1dd1a1">
        PNG
      </Text>
      <Text position={[1.2, -0.5, 0]} fontSize={0.15} color="#10ac84">
        WEBP
      </Text>
    </group>
  );
}

// 3. VIDEO SCENE: Film reel and play ring
function VideoScene() {
  const reelRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    reelRef.current.rotation.y = time * 0.8;
    ringRef.current.rotation.z = -time * 0.4;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central Film Reel Cylinder */}
      <group ref={reelRef}>
        <mesh castShadow>
          <cylinderGeometry args={[0.7, 0.7, 0.25, 24]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color="#2d3436" metalness={0.95} roughness={0.1} />
        </mesh>
        
        {/* Reel Cutout Holes */}
        {[-0.35, 0, 0.35].map((x, i) => (
          <group key={i} rotation={[Math.PI / 2, 0, (i * Math.PI) / 3]}>
            <mesh position={[0.3, 0.13, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 0.02, 12]} />
              <meshBasicMaterial color="#0b0c10" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Orbiting Play Icon Ring */}
      <group ref={ringRef}>
        <mesh>
          <torusGeometry args={[1.2, 0.015, 8, 32]} />
          <meshBasicMaterial color="#00cec9" transparent opacity={0.4} />
        </mesh>
        
        {/* Tiny floating play icon prism */}
        <mesh position={[1.2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.12, 0.2, 3]} />
          <meshBasicMaterial color="#00cec9" toneMapped={false} />
        </mesh>
      </group>

      <Text position={[0, 0.9, 0]} fontSize={0.15} color="#ffffff">
        MP4 → MKV
      </Text>
    </group>
  );
}

// 4. AUDIO SCENE: Wave bars
function AudioScene() {
  const barsRef = useRef([]);
  const barsCount = 7;

  // Initialize bar references
  const setRef = (el, idx) => {
    barsRef.current[idx] = el;
  };

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Scale each audio bar box up and down with sine math
    for (let i = 0; i < barsCount; i++) {
      if (barsRef.current[i]) {
        const factor = Math.sin(time * 3 + i * 0.8) * 0.4 + 0.65;
        barsRef.current[i].scale.y = factor;
        barsRef.current[i].position.y = (factor - 1) * 0.4;
      }
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Render vertical bar meshes */}
      {Array.from({ length: barsCount }).map((_, idx) => {
        const xOffset = (idx - (barsCount - 1) / 2) * 0.35;
        const colorVal = idx % 2 === 0 ? '#9b59b6' : '#815bf0';
        return (
          <mesh
            key={idx}
            ref={(el) => setRef(el, idx)}
            position={[xOffset, 0, 0]}
            castShadow
          >
            <boxGeometry args={[0.2, 0.8, 0.2]} />
            <meshPhysicalMaterial
              color={colorVal}
              emissive={colorVal}
              emissiveIntensity={0.9}
              transmission={0.4}
              thickness={0.5}
              roughness={0.05}
              clearcoat={1.0}
              clearcoatRoughness={0.02}
            />
          </mesh>
        );
      })}

      <Text position={[0, 0.8, 0]} fontSize={0.15} color="#9b59b6">
        WAV → MP3
      </Text>
    </group>
  );
}

// 5. DEFAULT SCENE: Rotating morphing crystal
function DefaultConversionScene() {
  const crystalRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    crystalRef.current.rotation.x = time * 0.5;
    crystalRef.current.rotation.y = time * 0.3;
    crystalRef.current.position.y = Math.sin(time * 1.5) * 0.1;
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={crystalRef} castShadow>
        <dodecahedronGeometry args={[0.75]} />
        <meshPhysicalMaterial
          color="#6c5ce7"
          emissive="#6c5ce7"
          emissiveIntensity={0.9}
          transmission={0.85}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>
      
      {/* Outer spinning wireframe ring */}
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.1, 0.01, 8, 32]} />
        <meshBasicMaterial color="#00cec9" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

export default function Conversion3D({ category }) {
  // Select matching category sub-scene
  const renderScene = () => {
    switch (category) {
      case 'document':
        return <DocumentScene />;
      case 'image':
        return <ImageScene />;
      case 'video':
        return <VideoScene />;
      case 'audio':
        return <AudioScene />;
      default:
        return <DefaultConversionScene />;
    }
  };

  return (
    <group position={[0, 0, 0]}>
      {renderScene()}
    </group>
  );
}
