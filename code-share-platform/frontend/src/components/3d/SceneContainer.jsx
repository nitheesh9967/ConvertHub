import React, { useState, useEffect, Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { AdaptiveEvents, Html } from '@react-three/drei';
import * as THREE from 'three';

// Helper to check if WebGL is supported
const checkWebGLSupport = () => {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
};

// Camera Rig to add subtle interactive mouse-parallax
function CameraRig({ intensity = 0.5 }) {
  const { camera, pointer } = useThree();
  const target = new THREE.Vector3();

  useFrame((state) => {
    // Smoothly interpolate camera position based on cursor pointer
    target.set(pointer.x * intensity, pointer.y * intensity, camera.position.z);
    camera.position.lerp(target, 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function SceneContainer({
  children,
  fallback = null,
  parallax = true,
  parallaxIntensity = 0.6,
  cameraPos = [0, 0, 5],
  fov = 50,
  shadows = true,
  className = "",
  style = {}
}) {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isLowPerformance, setIsLowPerformance] = useState(false);

  useEffect(() => {
    // Detect WebGL support
    const isSupported = checkWebGLSupport();
    setHasWebGL(isSupported);

    // Detect if device is low performance (e.g. mobile, older browser, or battery saving)
    const checkPerformance = () => {
      // Basic check: mobile devices or slow processors
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      );
      if (isMobile) {
        setIsLowPerformance(true);
      }
    };
    checkPerformance();
  }, []);

  if (!hasWebGL) {
    return (
      <div 
        className={`webgl-fallback ${className}`}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'radial-gradient(circle at center, #0e0e1a 0%, #030303 100%)',
          borderRadius: '16px',
          overflow: 'hidden',
          position: 'relative',
          ...style
        }}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div 
      className={`scene-container ${className}`} 
      style={{ 
        width: '100%', 
        height: '100%', 
        position: 'relative', 
        overflow: 'hidden',
        ...style 
      }}
    >
      <Canvas
        shadows={shadows && !isLowPerformance}
        gl={{ 
          antialias: !isLowPerformance, 
          powerPreference: "high-performance",
          alpha: true 
        }}
        dpr={isLowPerformance ? [1, 1] : [1, 2]} // limit pixel ratio for performance
        camera={{ position: cameraPos, fov: fov }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'auto' }}
      >
        {/* Adaptive events to improve performance during movement */}
        <AdaptiveEvents />

        {/* Studio Lighting */}
        <ambientLight intensity={isLowPerformance ? 1.0 : 0.65} />
        
        {/* Main bright white key light to make colors vibrant */}
        <directionalLight
          position={[6, 8, 6]}
          intensity={2.2}
          color="#ffffff"
          castShadow={shadows && !isLowPerformance}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0001}
        />

        {/* Dynamic magenta/purple fill key */}
        <directionalLight
          position={[-6, 4, 3]}
          intensity={1.5}
          color="#a55eea"
        />

        {/* Cyan rim light for futuristic reflections */}
        <pointLight position={[-5, -3, 3]} intensity={1.8} color="#00cec9" />
        
        {/* Soft fill light */}
        <pointLight position={[0, 5, -4]} intensity={1.2} color="#6c5ce7" />

        {/* Sub-scene rendering */}
        <Suspense fallback={
          <Html center>
            <div className="spinner spinner-sm" style={{ borderTopColor: 'var(--accent-primary)' }} />
          </Html>
        }>
          {children}
        </Suspense>

        {/* Parallax interaction rig */}
        {parallax && !isLowPerformance && <CameraRig intensity={parallaxIntensity} />}
      </Canvas>
    </div>
  );
}
