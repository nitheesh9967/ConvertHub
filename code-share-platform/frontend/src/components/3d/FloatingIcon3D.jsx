import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// 1. GEAR
function GearShape({ color }) {
  const teethCount = 8;
  return (
    <group>
      {/* Central hub */}
      <mesh castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.18, 16]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
      
      {/* Center hole */}
      <mesh position={[0, 0, 0.1]}>
        <cylinderGeometry args={[0.1, 0.1, 0.2, 12]} rotation={[Math.PI / 2, 0, 0]} />
        <meshBasicMaterial color="#030303" />
      </mesh>

      {/* Radial teeth */}
      {Array.from({ length: teethCount }).map((_, idx) => {
        const angle = (idx * Math.PI * 2) / teethCount;
        return (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.42, Math.sin(angle) * 0.42, 0]}
            rotation={[0, 0, angle]}
            castShadow
          >
            <boxGeometry args={[0.15, 0.15, 0.15]} />
            <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
          </mesh>
        );
      })}
    </group>
  );
}

// 2. SHIELD
function ShieldShape({ color }) {
  return (
    <group>
      {/* Main Shield body */}
      <mesh castShadow>
        <boxGeometry args={[0.7, 0.6, 0.1]} />
        <meshPhysicalMaterial
          color={color}
          transmission={0.75}
          thickness={1.0}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>
      {/* Pointed bottom */}
      <mesh position={[0, -0.35, 0]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.1]} />
        <meshPhysicalMaterial
          color={color}
          transmission={0.75}
          thickness={1.0}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>
      {/* Inner glowing crest */}
      <mesh position={[0, -0.05, 0.06]}>
        <boxGeometry args={[0.3, 0.3, 0.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}

// 3. LINK
function LinkShape({ color }) {
  return (
    <group>
      {/* Left Ring */}
      <mesh position={[-0.2, 0, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <torusGeometry args={[0.3, 0.08, 8, 24]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Right Ring linked inside */}
      <mesh position={[0.2, 0, 0]} rotation={[Math.PI / 2, Math.PI / 4, 0]} castShadow>
        <torusGeometry args={[0.3, 0.08, 8, 24]} />
        <meshStandardMaterial color="#00cec9" metalness={0.95} roughness={0.1} />
      </mesh>
    </group>
  );
}

// 4. LOCK
function LockShape({ color }) {
  return (
    <group position={[0, -0.1, 0]}>
      {/* Lock Body */}
      <mesh castShadow>
        <boxGeometry args={[0.6, 0.45, 0.2]} />
        <meshStandardMaterial color={color} metalness={0.95} roughness={0.1} />
      </mesh>
      {/* Lock Shackle */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <torusGeometry args={[0.22, 0.06, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#dcdde1" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[-0.22, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
        <meshStandardMaterial color="#dcdde1" metalness={0.95} roughness={0.05} />
      </mesh>
      <mesh position={[0.22, 0.15, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.3, 8]} />
        <meshStandardMaterial color="#dcdde1" metalness={0.95} roughness={0.05} />
      </mesh>
    </group>
  );
}

// 5. STAR
function StarShape({ color }) {
  return (
    <group>
      <mesh castShadow>
        <octahedronGeometry args={[0.5, 0]} />
        <meshPhysicalMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.9}
          roughness={0.05}
          clearcoat={1.0}
        />
      </mesh>
      {/* Subtle outer glowing loop */}
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <torusGeometry args={[0.75, 0.015, 8, 24]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

// 6. FILE
function FileShape({ color }) {
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[0.55, 0.75, 0.05]} />
        <meshPhysicalMaterial
          color={color}
          transmission={0.75}
          thickness={1.0}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
        />
      </mesh>
      {/* Folding Corner */}
      <mesh position={[0.2, 0.3, 0.03]} rotation={[0, 0, Math.PI / 4]} castShadow>
        <boxGeometry args={[0.15, 0.15, 0.05]} />
        <meshStandardMaterial color="#ffffff" roughness={0.2} />
      </mesh>
    </group>
  );
}

export default function FloatingIcon3D({ 
  icon = 'star', 
  color = '#815bf0', 
  scale = 1.0,
  speedFactor = 1.0,
  bobFactor = 1.0
}) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);
  
  // Keep track of smooth rotation speed & hover state interpolations
  const rotationSpeed = useRef(0.5);
  const hoverHeight = useRef(0);
  const glowIntensity = useRef(0);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Smooth transition for rotation speed (spins faster on hover)
    const targetSpeed = hovered ? 2.5 : 0.6 * speedFactor;
    rotationSpeed.current = THREE.MathUtils.lerp(rotationSpeed.current, targetSpeed, 0.08);

    // Smooth transition for vertical hover lift
    const targetHeight = hovered ? 0.25 : 0;
    hoverHeight.current = THREE.MathUtils.lerp(hoverHeight.current, targetHeight, 0.1);

    // Apply rotation and bobbing math
    meshRef.current.rotation.y = time * rotationSpeed.current;
    meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.15;
    meshRef.current.position.y = hoverHeight.current + Math.sin(time * 1.8) * 0.08 * bobFactor;
    
    // Smooth transition for scale (grow slightly on hover)
    const targetScale = hovered ? scale * 1.15 : scale;
    meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.1));
  });

  const getShape = () => {
    switch (icon) {
      case 'gear':
        return <GearShape color={color} />;
      case 'shield':
        return <ShieldShape color={color} />;
      case 'link':
        return <LinkShape color={color} />;
      case 'lock':
        return <LockShape color={color} />;
      case 'file':
        return <FileShape color={color} />;
      case 'star':
      default:
        return <StarShape color={color} />;
    }
  };

  return (
    <group 
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {getShape()}
    </group>
  );
}
