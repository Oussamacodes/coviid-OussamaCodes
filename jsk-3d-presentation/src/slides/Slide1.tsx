import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Float, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const Slide1: React.FC = () => {
  const globeRef = useRef<THREE.Mesh>(null);
  const arrowsRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.005;
    }
    if (arrowsRef.current) {
      arrowsRef.current.rotation.y = Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4, 0]}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.4}
            height={0.2}
            curveSegments={12}
          >
            JSK DISTRIBUTION
            <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
          </Text3D>
        </Float>
      </Center>

      <Center position={[0, 3, 0]}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.25}
            height={0.15}
            curveSegments={12}
          >
            Bilan de Performance 2025
            <meshStandardMaterial color="#764ba2" metalness={0.8} roughness={0.2} />
          </Text3D>
        </Float>
      </Center>

      {/* Rotating Globe */}
      <mesh ref={globeRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color="#3b82f6"
          wireframe={true}
          transparent={true}
          opacity={0.6}
        />
      </mesh>

      {/* Inner sphere for depth */}
      <Sphere args={[1.3, 32, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#667eea"
          transparent={true}
          opacity={0.3}
        />
      </Sphere>

      {/* Animated arrows */}
      <group ref={arrowsRef}>
        {[0, 120, 240].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x = Math.cos(rad) * 2.5;
          const z = Math.sin(rad) * 2.5;
          return (
            <group key={i} position={[x, 0, z]} rotation={[0, -rad, 0]}>
              <mesh position={[0, 0, 0]}>
                <coneGeometry args={[0.2, 0.5, 8]} />
                <meshStandardMaterial color={i === 0 ? "#10b981" : i === 1 ? "#ef4444" : "#f59e0b"} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Subtitle text */}
      <Center position={[0, -2.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.15}
          height={0.05}
          curveSegments={8}
        >
          Axes Strategiques
          <meshStandardMaterial color="#ffffff" />
        </Text3D>
      </Center>

      {/* Floating particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <Float key={i} speed={2 + Math.random() * 2} rotationIntensity={0.5}>
          <mesh position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 5
          ]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color={Math.random() > 0.5 ? "#667eea" : "#764ba2"}
              emissive={Math.random() > 0.5 ? "#667eea" : "#764ba2"}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

export default Slide1;
