import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

const Slide3: React.FC = () => {
  const bar2024Ref = useRef<THREE.Mesh>(null);
  const bar2025Ref = useRef<THREE.Mesh>(null);
  const textRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (bar2024Ref.current && time < 2) {
      bar2024Ref.current.scale.y = Math.min(time / 2, 1);
    }
    
    if (bar2025Ref.current && time > 1 && time < 3) {
      bar2025Ref.current.scale.y = Math.min((time - 1) / 2, 1);
    }

    if (textRef.current) {
      textRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.3}
          height={0.12}
          curveSegments={12}
        >
          Analyse de la Croissance
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      {/* 2024 Bar */}
      <group position={[-2, -2, 0]}>
        <mesh ref={bar2024Ref} position={[0, 1.8, 0]}>
          <boxGeometry args={[1.2, 3.6, 1.2]} />
          <meshStandardMaterial
            color="#3b82f6"
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
        <Center position={[0, 4, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.25}
            height={0.1}
          >
            72.5M
            <meshStandardMaterial color="#3b82f6" />
          </Text3D>
        </Center>
        <Center position={[0, -1, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.2}
            height={0.08}
          >
            2024
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
      </group>

      {/* 2025 Bar */}
      <group position={[2, -2, 0]}>
        <mesh ref={bar2025Ref} position={[0, 2.35, 0]}>
          <boxGeometry args={[1.2, 4.7, 1.2]} />
          <meshStandardMaterial
            color="#10b981"
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
        <Center position={[0, 5.2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.25}
            height={0.1}
          >
            94.2M
            <meshStandardMaterial color="#10b981" />
          </Text3D>
        </Center>
        <Center position={[0, -1, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.2}
            height={0.08}
          >
            2025
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
      </group>

      {/* Growth Arrow */}
      <group position={[0, 2, 0]}>
        <mesh rotation={[0, 0, -Math.PI / 4]}>
          <cylinderGeometry args={[0.05, 0.05, 3, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[1.5, 1.5, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <coneGeometry args={[0.15, 0.4, 16]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.5} />
        </mesh>
        <Center position={[0.5, 0.5, 0.5]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.3}
            height={0.1}
          >
            +29.84%
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.3} />
          </Text3D>
        </Center>
      </group>

      {/* Message */}
      <Center position={[0, -3.5, 0]}>
        <mesh ref={textRef}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.18}
            height={0.06}
          >
            Volume au rendez-vous
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </mesh>
      </Center>

      <Center position={[0, -4.2, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.18}
          height={0.06}
        >
          mais non profitable
          <meshStandardMaterial color="#ef4444" />
        </Text3D>
      </Center>

      {/* Base platform */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial
          color="#1a1a2e"
          transparent={true}
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

export default Slide3;
