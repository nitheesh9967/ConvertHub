import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Procedural 3D Laptop
function Laptop({ position, rotation }) {
  const lidRef = useRef();

  useFrame((state) => {
    // Subtle screen wobble/hinge animation
    const time = state.clock.getElapsedTime();
    lidRef.current.rotation.x = -Math.PI / 2.3 + Math.sin(time * 1.5) * 0.03;
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Laptop Keyboard Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.05, 1.0]} />
        <meshStandardMaterial color="#2d3436" metalness={0.95} roughness={0.15} />
      </mesh>
      
      {/* Laptop Keyboard Detail */}
      <mesh position={[0, 0.03, 0.05]}>
        <boxGeometry args={[1.3, 0.01, 0.6]} />
        <meshStandardMaterial color="#0b0b10" roughness={0.6} />
      </mesh>

      {/* Screen Hinge & Lid */}
      <group ref={lidRef} position={[0, 0.02, -0.48]}>
        {/* Screen back lid */}
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[1.5, 0.9, 0.04]} />
          <meshStandardMaterial color="#2d3436" metalness={0.95} roughness={0.15} />
        </mesh>
        
        {/* Screen glass panel */}
        <mesh position={[0, 0.45, 0.021]}>
          <planeGeometry args={[1.4, 0.8]} />
          <meshPhysicalMaterial
            color="#815bf0"
            emissive="#815bf0"
            emissiveIntensity={0.9}
            roughness={0.05}
            metalness={0.1}
            transmission={0.5}
            thickness={0.25}
          />
        </mesh>
      </group>
    </group>
  );
}

// Procedural 3D Smartphone
function Smartphone({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Phone Body */}
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.9, 0.06]} />
        <meshStandardMaterial color="#2d3436" metalness={0.95} roughness={0.1} />
      </mesh>
      
      {/* Screen Panel */}
      <mesh position={[0, 0, 0.031]}>
        <planeGeometry args={[0.45, 0.84]} />
        <meshPhysicalMaterial
          color="#00cec9"
          emissive="#00cec9"
          emissiveIntensity={0.9}
          roughness={0.05}
          metalness={0.15}
          transmission={0.5}
          thickness={0.15}
        />
      </mesh>
      
      {/* Camera Lens back */}
      <mesh position={[0.15, 0.35, -0.032]}>
        <cylinderGeometry args={[0.04, 0.04, 0.01, 8]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

// Procedural 3D Tablet
function Tablet({ position, rotation }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Tablet Body */}
      <mesh castShadow>
        <boxGeometry args={[0.9, 1.3, 0.05]} />
        <meshStandardMaterial color="#2d3436" metalness={0.9} roughness={0.15} />
      </mesh>
      
      {/* Screen Panel */}
      <mesh position={[0, 0, 0.026]}>
        <planeGeometry args={[0.82, 1.22]} />
        <meshPhysicalMaterial
          color="#6c5ce7"
          emissive="#6c5ce7"
          emissiveIntensity={0.8}
          roughness={0.05}
          metalness={0.15}
          transmission={0.4}
          thickness={0.2}
        />
      </mesh>
    </group>
  );
}

// Flowing Data Stream Particles
function DeviceStreamParticle({ start, end, delay }) {
  const meshRef = useRef();

  const curve = useMemo(() => {
    // Generate curved Bezier path with middle control point raised
    const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    mid.y += 1.2; // raise stream arc
    return new THREE.QuadraticBezierCurve3(start, mid, end);
  }, [start, end]);

  useFrame((state) => {
    const time = (state.clock.getElapsedTime() * 0.5 + delay) % 1;
    const pos = curve.getPointAt(time);
    meshRef.current.position.copy(pos);
    
    // Scale particles (start small, expand in middle, shrink at end)
    const scale = Math.sin(time * Math.PI) * 0.07;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#00cec9" toneMapped={false} />
    </mesh>
  );
}

// Holographic QR Code Box
function HolographicQR({ position }) {
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.5;
    groupRef.current.position.y = position[1] + Math.sin(time * 2) * 0.1;
  });

  // Generate mock QR code blocks
  const qrGrid = useMemo(() => {
    const cubes = [];
    const size = 5;
    const cellSize = 0.08;
    for (let x = 0; x < size; x++) {
      for (let z = 0; z < size; z++) {
        // Randomly place cubes to look like a QR code layout
        if ((x + z) % 2 === 0 || (x === 0 && z === 0) || (x === 4 && z === 4) || (x === 0 && z === 4) || (x === 4 && z === 0)) {
          cubes.push({
            pos: [
              (x - size / 2) * cellSize,
              0,
              (z - size / 2) * cellSize
            ]
          });
        }
      }
    }
    return cubes;
  }, []);

  return (
    <group ref={groupRef} position={[position[0], position[1], position[2]]}>
      {/* Local point light to make the QR hologram illuminate the surrounding phone/tablet */}
      <pointLight color="#00cec9" intensity={2.5} distance={3.0} />

      {/* Glowing Outer Wireframe Ring */}
      <mesh>
        <torusGeometry args={[0.4, 0.01, 8, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshBasicMaterial color="#815bf0" toneMapped={false} transparent opacity={0.8} />
      </mesh>

      {/* Rotating QR blocks */}
      <group>
        {qrGrid.map((cube, i) => (
          <mesh key={i} position={cube.pos}>
            <boxGeometry args={[0.06, 0.06, 0.06]} />
            <meshBasicMaterial color="#00cec9" toneMapped={false} />
          </mesh>
        ))}
      </group>
      
      {/* Semi-transparent center base */}
      <mesh>
        <boxGeometry args={[0.5, 0.02, 0.5]} />
        <meshPhysicalMaterial
          color="#815bf0"
          transmission={0.9}
          thickness={0.5}
          roughness={0.05}
          clearcoat={1.0}
          transparent
          opacity={0.5}
        />
      </mesh>
    </group>
  );
}

export default function Transfer3D() {
  const laptopPos = useMemo(() => new THREE.Vector3(-1.3, -0.4, 0), []);
  const smartphonePos = useMemo(() => new THREE.Vector3(1.3, -0.4, 0.3), []);
  const tabletPos = useMemo(() => new THREE.Vector3(0, -0.2, -1.0), []);

  return (
    <group position={[0, -0.1, 0]}>
      {/* 3D Devices */}
      <Laptop position={laptopPos} rotation={[0.1, 0.5, -0.05]} />
      <Smartphone position={smartphonePos} rotation={[-0.1, -0.4, 0.1]} />
      <Tablet position={tabletPos} rotation={[0, -0.15, 0]} />

      {/* Glowing connection lines (bezier path wires) */}
      <group>
        {/* Laptop to Phone Data Stream */}
        <DeviceStreamParticle start={laptopPos} end={smartphonePos} delay={0} />
        <DeviceStreamParticle start={laptopPos} end={smartphonePos} delay={0.33} />
        <DeviceStreamParticle start={laptopPos} end={smartphonePos} delay={0.66} />

        {/* Phone to Tablet Data Stream */}
        <DeviceStreamParticle start={smartphonePos} end={tabletPos} delay={0.1} />
        <DeviceStreamParticle start={smartphonePos} end={tabletPos} delay={0.43} />
        <DeviceStreamParticle start={smartphonePos} end={tabletPos} delay={0.76} />

        {/* Tablet to Laptop Data Stream */}
        <DeviceStreamParticle start={tabletPos} end={laptopPos} delay={0.2} />
        <DeviceStreamParticle start={tabletPos} end={laptopPos} delay={0.53} />
        <DeviceStreamParticle start={tabletPos} end={laptopPos} delay={0.86} />
      </group>

      {/* Holographic QR Code rising above the smartphone */}
      <HolographicQR position={[1.3, 0.5, 0.3]} />

      {/* Soft ground reflection plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <shadowMaterial opacity={0.3} />
      </mesh>
    </group>
  );
}
