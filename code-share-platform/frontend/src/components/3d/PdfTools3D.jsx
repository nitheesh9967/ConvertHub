import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

// 1. MERGE: Multiple sheets compressing into one solid PDF block
function MergeScene() {
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const cycle = (time * 0.5) % 1; // 2s cycle
    
    // Animate sheets compressing together
    const children = groupRef.current.children;
    for (let i = 0; i < children.length - 1; i++) {
      const sheet = children[i];
      // Target Y is 0 (merged)
      const startY = (i - 1.5) * 0.4;
      sheet.position.y = THREE.MathUtils.lerp(startY, 0, Math.min(cycle * 1.5, 1));
      
      // Fade out opacity as they merge into the final block
      if (sheet.material) {
        sheet.material.opacity = cycle > 0.85 ? 0 : 1;
      }
    }

    // Final consolidated block appears at the end of merge cycle
    const finalBlock = children[children.length - 1];
    if (cycle > 0.6) {
      finalBlock.scale.y = THREE.MathUtils.lerp(0.01, 0.4, (cycle - 0.6) * 2.5);
      finalBlock.material.opacity = 1;
    } else {
      finalBlock.scale.y = 0.01;
      finalBlock.material.opacity = 0;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} rotation={[0.2, -0.4, 0]}>
      {/* 4 Separate incoming red PDF sheets */}
      {[0, 1, 2, 3].map((idx) => (
        <mesh key={idx} position={[0, (idx - 1.5) * 0.4, 0]}>
          <boxGeometry args={[1.0, 0.02, 0.7]} />
          <meshPhysicalMaterial
            color="#ee5253"
            transmission={0.8}
            thickness={0.8}
            roughness={0.05}
            clearcoat={1.0}
            transparent
            opacity={1}
          />
        </mesh>
      ))}

      {/* Resulting merged thick PDF document */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.02, 1, 0.72]} />
        <meshPhysicalMaterial
          color="#ff4757"
          transmission={0.8}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
          transparent
          opacity={0}
        />
      </mesh>
    </group>
  );
}

// 2. SPLIT: One thick block fanning out into separate floating pages
function SplitScene() {
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const cycle = (time * 0.5) % 1; // 2s cycle
    
    const children = groupRef.current.children;
    // Initial block shrinking
    const initialBlock = children[0];
    if (cycle < 0.3) {
      initialBlock.scale.y = THREE.MathUtils.lerp(0.4, 0.01, cycle * 3.3);
      initialBlock.material.opacity = 1;
    } else {
      initialBlock.scale.y = 0.01;
      initialBlock.material.opacity = 0;
    }

    // Split pages fanning out
    for (let i = 1; i < children.length; i++) {
      const page = children[i];
      const angleOffset = (i - 2.5) * 0.3; // Fan rotation angle
      
      if (cycle > 0.2) {
        const progress = Math.min((cycle - 0.2) * 1.3, 1);
        page.position.x = THREE.MathUtils.lerp(0, (i - 2.5) * 0.5, progress);
        page.position.y = THREE.MathUtils.lerp(0, Math.sin(progress * Math.PI) * 0.2, progress);
        page.rotation.y = THREE.MathUtils.lerp(0, angleOffset, progress);
        page.material.opacity = 1;
      } else {
        page.position.set(0, 0, 0);
        page.rotation.set(0, 0, 0);
        page.material.opacity = 0;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.1, 0]} rotation={[0.1, 0, 0]}>
      {/* Thick block starting point */}
      <mesh>
        <boxGeometry args={[0.9, 0.4, 0.65]} />
        <meshPhysicalMaterial
          color="#ff4757"
          transmission={0.8}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          transparent
        />
      </mesh>

      {/* 4 Splitted fanning sheets */}
      {[0, 1, 2, 3].map((idx) => (
        <mesh key={idx}>
          <boxGeometry args={[0.7, 0.9, 0.02]} />
          <meshPhysicalMaterial
            color="#ee5253"
            transmission={0.8}
            thickness={0.8}
            roughness={0.05}
            clearcoat={1.0}
            transparent
            opacity={0}
          />
        </mesh>
      ))}
    </group>
  );
}

// 3. COMPRESS: Red PDF box vacuuming down into a compact block with shockwaves
function CompressScene() {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    const cycle = (time * 0.55) % 1; // 1.8s cycle
    
    // Scale mesh down suddenly, then slowly restore
    if (cycle < 0.25) {
      const scale = THREE.MathUtils.lerp(1.1, 0.5, cycle * 4);
      meshRef.current.scale.set(scale, scale * 1.2, scale);
      
      // Shockwave ring expansions
      ringRef.current.scale.setScalar(cycle * 12);
      ringRef.current.material.opacity = (0.25 - cycle) * 4;
    } else {
      const progress = (cycle - 0.25) / 0.75;
      const scale = THREE.MathUtils.lerp(0.5, 1.1, progress);
      meshRef.current.scale.set(scale, scale * 1.2, scale);
      
      ringRef.current.scale.setScalar(0.01);
      ringRef.current.material.opacity = 0;
    }

    meshRef.current.rotation.y = time * 0.8;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Target Document Box */}
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[0.7, 0.9, 0.15]} />
        <meshPhysicalMaterial
          color="#ff4757"
          transmission={0.8}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>

      {/* Glowing shockwave compression ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.02, 8, 24]} />
        <meshBasicMaterial color="#00cec9" transparent opacity={0} />
      </mesh>
    </group>
  );
}

// 4. ROTATE: Document sheet spinning 90 degrees in segments
function RotateScene() {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Smooth step rotation (every 2 seconds, rotate 90 degrees)
    const segment = Math.floor(time / 1.5);
    const progress = (time % 1.5) / 1.5;
    
    // Ease rotation interpolation
    const easeProgress = Math.min(progress * 3, 1); // rotate fast in first 33%
    const targetAngle = segment * (Math.PI / 2) + easeProgress * (Math.PI / 2);
    
    meshRef.current.rotation.z = targetAngle;
    meshRef.current.position.y = Math.sin(time * 2) * 0.1;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Outer rotation arrow loop indicator */}
      <mesh>
        <torusGeometry args={[1.2, 0.01, 8, 32]} />
        <meshBasicMaterial color="#815bf0" transparent opacity={0.25} />
      </mesh>

      {/* Rotating PDF page */}
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[0.8, 1.1, 0.04]} />
        <meshPhysicalMaterial
          color="#ee5253"
          transmission={0.8}
          thickness={1.2}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>

      {/* Small rotate indicator icon */}
      <mesh position={[0, 1.2, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[0.08, 0.15, 3]} />
        <meshBasicMaterial color="#815bf0" />
      </mesh>
    </group>
  );
}

// 5. PROTECT: 3D Lock snapping open and shut
function ProtectScene({ lockState = 'lock' }) {
  const lockRef = useRef();
  const shackleRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Bob lock body
    lockRef.current.position.y = Math.sin(time * 1.5) * 0.08;
    
    // Cycle lock snapping open & shut
    const cycle = (time * 0.4) % 1;
    const isLocked = lockState === 'lock' ? cycle < 0.6 : cycle > 0.6;

    if (isLocked) {
      // Shackle snaps down into lock
      shackleRef.current.position.y = 0.35;
      shackleRef.current.rotation.y = 0;
    } else {
      // Shackle pops up and rotates away
      shackleRef.current.position.y = 0.55;
      shackleRef.current.rotation.y = 0.5;
    }
  });

  return (
    <group ref={lockRef} position={[0, -0.2, 0]}>
      {/* Solid Lock Body */}
      <mesh castShadow>
        <boxGeometry args={[0.8, 0.6, 0.3]} />
        <meshStandardMaterial color="#2d3436" metalness={0.95} roughness={0.1} />
      </mesh>
      
      {/* Keyhole detail */}
      <mesh position={[0, -0.1, 0.16]}>
        <cylinderGeometry args={[0.05, 0.05, 0.01, 8]} rotation={[Math.PI / 2, 0, 0]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      <mesh position={[0, -0.2, 0.16]}>
        <boxGeometry args={[0.03, 0.1, 0.01]} />
        <meshBasicMaterial color="#000" />
      </mesh>

      {/* Lock Shackle */}
      <group ref={shackleRef} position={[0, 0.35, 0]}>
        <mesh castShadow>
          <torusGeometry args={[0.3, 0.08, 12, 24, Math.PI]} />
          <meshStandardMaterial color="#dcdde1" metalness={0.95} roughness={0.05} />
        </mesh>
        {/* Shackle extensions inserting into body */}
        <mesh position={[-0.3, -0.2, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.4, 12]} />
          <meshStandardMaterial color="#dcdde1" metalness={0.95} />
        </mesh>
        <mesh position={[0.3, -0.2, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.4, 12]} />
          <meshStandardMaterial color="#dcdde1" metalness={0.95} />
        </mesh>
      </group>
    </group>
  );
}

// 6. DEFAULT IDLE SCENE
function DefaultPdfScene() {
  const meshRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.5;
    meshRef.current.position.y = Math.sin(time * 2) * 0.1;
  });

  return (
    <group position={[0, 0, 0]}>
      <mesh ref={meshRef} castShadow>
        <boxGeometry args={[0.8, 1.1, 0.08]} />
        <meshPhysicalMaterial
          color="#ff4757"
          transmission={0.8}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>
    </group>
  );
}

export default function PdfTools3D({ tool }) {
  // Map selected tool to 3D sub-scene
  const renderScene = () => {
    switch (tool) {
      case 'merge':
        return <MergeScene />;
      case 'split':
        return <SplitScene />;
      case 'compress':
        return <CompressScene />;
      case 'rotate':
        return <RotateScene />;
      case 'protect':
        return <ProtectScene lockState="lock" />;
      case 'unlock':
        return <ProtectScene lockState="unlock" />;
      default:
        return <DefaultPdfScene />;
    }
  };

  return (
    <group position={[0, 0, 0]}>
      {renderScene()}
    </group>
  );
}
