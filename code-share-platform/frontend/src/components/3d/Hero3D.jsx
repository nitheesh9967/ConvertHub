import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

// Orbiting File Component
function FloatingFileCard({ ext, color, radius, speed, startAngle, heightOffset }) {
  const meshRef = useRef();
  const textRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Orbit angle
    const angle = startAngle + time * speed;
    
    // Position on orbit circle
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    
    // Add vertical waving (bobbing)
    const y = heightOffset + Math.sin(time * 2 + startAngle) * 0.4;
    
    meshRef.current.position.set(x, y, z);
    
    // Face the center (cloud) or spin slowly
    meshRef.current.rotation.y = -angle + Math.PI / 2;
    meshRef.current.rotation.x = Math.sin(time + startAngle) * 0.15;
    meshRef.current.rotation.z = Math.cos(time + startAngle) * 0.1;
  });

  return (
    <group ref={meshRef}>
      {/* File Card Base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 1.1, 0.08]} />
        <meshPhysicalMaterial
          color={color}
          transmission={0.75}
          thickness={1.5}
          roughness={0.05}
          clearcoat={1.0}
          clearcoatRoughness={0.02}
          transparent={true}
          opacity={0.9}
          metalness={0.2}
          reflectivity={0.95}
        />
      </mesh>
      
      {/* Visual File Folder Tab */}
      <mesh position={[-0.2, 0.58, 0]} castShadow>
        <boxGeometry args={[0.4, 0.1, 0.08]} />
        <meshPhysicalMaterial
          color={color}
          transmission={0.75}
          thickness={1.2}
          roughness={0.05}
          clearcoat={1.0}
          transparent={true}
          opacity={0.9}
        />
      </mesh>

      {/* Embedded Glowing Badge */}
      <mesh position={[0, -0.2, 0.05]}>
        <planeGeometry args={[0.6, 0.2]} />
        <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.3} />
      </mesh>

      {/* File Extension Text */}
      <Text
        ref={textRef}
        position={[0, 0.1, 0.06]}
        fontSize={0.24}
        color="#ffffff"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfMZhrib2Bg-4.ttf" // Inter font file
        anchorX="center"
        anchorY="middle"
        depthOffset={-1}
      >
        {ext}
      </Text>
      
      {/* Small Decorative Lines inside file */}
      <mesh position={[0, -0.15, 0.05]}>
        <planeGeometry args={[0.5, 0.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, -0.25, 0.05]}>
        <planeGeometry args={[0.5, 0.02]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

// Data flow particles from files to the cloud
function FlowParticle({ startPos, delay }) {
  const meshRef = useRef();
  
  // Create Bezier Curve path from startPos to center [0,0,0]
  const curve = useMemo(() => {
    const end = new THREE.Vector3(0, 0, 0);
    const mid1 = new THREE.Vector3(
      startPos.x * 0.7 + (Math.random() - 0.5) * 2,
      startPos.y * 0.8 + 1,
      startPos.z * 0.7 + (Math.random() - 0.5) * 2
    );
    return new THREE.QuadraticBezierCurve3(startPos, mid1, end);
  }, [startPos]);

  useFrame((state) => {
    const time = (state.clock.getElapsedTime() * 0.4 + delay) % 1;
    const point = curve.getPointAt(time);
    meshRef.current.position.copy(point);
    
    // Scale particles down as they approach the center
    const scale = (1 - time) * 0.08;
    meshRef.current.scale.set(scale, scale, scale);
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#00cec9" toneMapped={false} />
    </mesh>
  );
}

// Main Cloud Component
function CloudServer() {
  const groupRef = useRef();
  const coreRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Rotate the cloud group slowly
    groupRef.current.rotation.y = time * 0.08;
    
    // Slowly float cloud up and down
    groupRef.current.position.y = Math.sin(time * 0.5) * 0.15;
    
    // Pulse the core glow
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Server Tower Core inside the cloud */}
      <group position={[0, -0.2, 0]}>
        <mesh ref={coreRef} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 1.2, 16]} />
          <meshStandardMaterial
            color="#2d3436"
            roughness={0.15}
            metalness={0.95}
          />
        </mesh>
        {/* Neon vertical glowing strips in alternating vibrant colors */}
        {[-0.15, 0, 0.15].map((z, idx) => {
          const neonColors = ["#815bf0", "#00cec9", "#ff4757"];
          return (
            <mesh key={idx} position={[0.31, 0, z]}>
              <boxGeometry args={[0.02, 1.0, 0.04]} />
              <meshBasicMaterial color={neonColors[idx]} toneMapped={false} />
            </mesh>
          );
        })}
      </group>

      {/* Internal Core Glow Light - Projects out through the glass cloud */}
      <pointLight position={[0, 0, 0]} intensity={3.5} distance={5} color="#815bf0" />
      <pointLight position={[0.2, 0.2, 0.2]} intensity={2.0} distance={4} color="#00cec9" />

      {/* Cloud Nodes (Overlapping glass spheres with glowing refractive depth) */}
      <group>
        {/* Main central sphere */}
        <mesh position={[0, 0, 0]} castShadow>
          <sphereGeometry args={[0.9, 32, 32]} />
          <meshPhysicalMaterial
            transmission={0.95}
            thickness={2.2}
            roughness={0.05}
            clearcoat={1.0}
            color="#e0f7fa"
            transparent
            opacity={0.5}
            ior={1.6}
          />
        </mesh>
        {/* Left node */}
        <mesh position={[-0.7, -0.15, 0.2]} castShadow>
          <sphereGeometry args={[0.65, 24, 24]} />
          <meshPhysicalMaterial
            transmission={0.95}
            thickness={1.8}
            roughness={0.05}
            clearcoat={1.0}
            color="#f3e5f5"
            transparent
            opacity={0.45}
            ior={1.5}
          />
        </mesh>
        {/* Right node */}
        <mesh position={[0.7, -0.1, -0.2]} castShadow>
          <sphereGeometry args={[0.68, 24, 24]} />
          <meshPhysicalMaterial
            transmission={0.95}
            thickness={1.8}
            roughness={0.05}
            clearcoat={1.0}
            color="#e3f2fd"
            transparent
            opacity={0.45}
            ior={1.5}
          />
        </mesh>
        {/* Top node */}
        <mesh position={[0.1, 0.5, -0.1]} castShadow>
          <sphereGeometry args={[0.55, 24, 24]} />
          <meshPhysicalMaterial
            transmission={0.95}
            thickness={1.5}
            roughness={0.05}
            clearcoat={1.0}
            color="#ffffff"
            transparent
            opacity={0.4}
            ior={1.4}
          />
        </mesh>
      </group>
    </group>
  );
}

// Background Starfield particles
function Starfield({ count = 200 }) {
  const pointsRef = useRef();

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // Create points in a spherical shell around center
      const r = 4 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      sz[i] = Math.random() * 0.08 + 0.02;
    }
    return [pos, sz];
  }, [count]);

  useFrame((state) => {
    pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#815bf0"
        size={0.06}
        sizeAttenuation={true}
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function Hero3D() {
  // Configured file formats to orbit around the cloud
  const files = [
    { ext: '.PDF', color: '#ff6b6b', radius: 2.2, speed: 0.15, startAngle: 0, heightOffset: 0.2 },
    { ext: '.DOCX', color: '#54a0ff', radius: 2.5, speed: -0.12, startAngle: Math.PI / 3, heightOffset: -0.4 },
    { ext: '.PNG', color: '#1dd1a1', radius: 2.0, speed: 0.18, startAngle: (2 * Math.PI) / 3, heightOffset: 0.5 },
    { ext: '.ZIP', color: '#feca57', radius: 2.7, speed: -0.1, startAngle: Math.PI, heightOffset: -0.1 },
    { ext: '.MP4', color: '#00d2d3', radius: 2.4, speed: 0.14, startAngle: (4 * Math.PI) / 3, heightOffset: 0.3 },
    { ext: '.MP3', color: '#9b59b6', radius: 2.6, speed: -0.16, startAngle: (5 * Math.PI) / 3, heightOffset: -0.3 }
  ];

  // Starting positions for bezier curves for particles
  const particleStartPositions = useMemo(() => {
    return files.map(f => {
      const x = Math.cos(f.startAngle) * f.radius;
      const z = Math.sin(f.startAngle) * f.radius;
      return new THREE.Vector3(x, f.heightOffset, z);
    });
  }, []);

  return (
    <group position={[0, -0.2, 0]}>
      {/* Central Cloud Server */}
      <CloudServer />

      {/* Orbiting File Cards */}
      {files.map((file, i) => (
        <FloatingFileCard
          key={i}
          ext={file.ext}
          color={file.color}
          radius={file.radius}
          speed={file.speed}
          startAngle={file.startAngle}
          heightOffset={file.heightOffset}
        />
      ))}

      {/* Flowing Data Streams (Particles moving from card positions to cloud) */}
      {particleStartPositions.map((startPos, idx) => (
        <group key={idx}>
          <FlowParticle startPos={startPos} delay={0} />
          <FlowParticle startPos={startPos} delay={0.33} />
          <FlowParticle startPos={startPos} delay={0.66} />
        </group>
      ))}

      {/* Flying Conversion Loop Pipes (Torus visual orbits) */}
      <group rotation={[Math.PI / 6, 0, Math.PI / 8]}>
        {/* Inner glow wireframe orbit */}
        <mesh>
          <torusGeometry args={[2.3, 0.012, 8, 48]} />
          <meshBasicMaterial color="#00cec9" transparent opacity={0.15} />
        </mesh>
      </group>
      <group rotation={[-Math.PI / 8, Math.PI / 4, 0]}>
        <mesh>
          <torusGeometry args={[2.5, 0.012, 8, 48]} />
          <meshBasicMaterial color="#815bf0" transparent opacity={0.15} />
        </mesh>
      </group>

      {/* Ambient Starfield Particles */}
      <Starfield count={150} />
    </group>
  );
}
