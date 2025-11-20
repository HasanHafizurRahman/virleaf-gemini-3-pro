import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';

// --- Digital Garden Particles ---
const PARTICLE_COUNT = 1500;
const CONNECTOR_DISTANCE = 1.5;

const Particles = ({ isDark }: { isDark: boolean }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { mouse, viewport, camera } = useThree();
  
  // Generate initial random positions and velocities
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const vel = new Float32Array(PARTICLE_COUNT * 3);
    
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Spread particles in a wide area
      pos[i * 3] = (Math.random() - 0.5) * 25;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25; // y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10; // z
      
      vel[i * 3] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.01;
    }
    return [pos, vel];
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  
  // Target color based on theme
  const brandColor = new THREE.Color('#71A845');
  const secondaryColor = isDark ? new THREE.Color('#2a4a1d') : new THREE.Color('#a3d47e');

  useFrame((state) => {
    if (!meshRef.current) return;

    // Convert mouse screen coords (-1 to 1) to world coords at z=0 roughly
    const mouseX = (mouse.x * viewport.width) / 2;
    const mouseY = (mouse.y * viewport.height) / 2;

    // Slowly rotate the camera or group based on time
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.05;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      let x = positions[i * 3];
      let y = positions[i * 3 + 1];
      let z = positions[i * 3 + 2];
      
      // Interaction: Repel from mouse
      // We need to account for the rotation of the container when calculating distance
      // For simplicity in this demo, we'll approximate a localized effect
      
      // Update position with velocity
      x += velocities[i * 3];
      y += velocities[i * 3 + 1];
      z += velocities[i * 3 + 2];

      // Boundary check (wrap around)
      if (x > 15) x = -15; if (x < -15) x = 15;
      if (y > 15) y = -15; if (y < -15) y = 15;
      if (z > 5) z = -5;   if (z < -5) z = 5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Apply to dummy object
      dummy.position.set(x, y, z);
      
      // Scale based on 'breath'
      const scale = 1 + Math.sin(time * 2 + i) * 0.3;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();

      // Set matrix
      meshRef.current.setMatrixAt(i, dummy.matrix);

      // Color variation
      const mixFactor = (Math.sin(i * 0.1 + time) + 1) / 2; 
      color.lerpColors(secondaryColor, brandColor, mixFactor);
      meshRef.current.setColorAt(i, color);
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, PARTICLE_COUNT]}>
      <dodecahedronGeometry args={[0.08, 0]} />
      <meshStandardMaterial 
        roughness={0.4} 
        metalness={0.8}
        emissive={brandColor}
        emissiveIntensity={isDark ? 0.4 : 0.1}
      />
    </instancedMesh>
  );
};

// --- Scene Container ---
interface SceneProps {
  isDark: boolean;
}

const Scene: React.FC<SceneProps> = ({ isDark }) => {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={isDark ? 0.5 : 1.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#71A845" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="cyan" />
        <Particles isDark={isDark} />
        <Environment preset="city" />
        <fog attach="fog" args={[isDark ? '#0f1115' : '#f4f5f0', 8, 25]} />
      </Canvas>
    </div>
  );
};

export default Scene;
