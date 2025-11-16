import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Float } from '@react-three/drei';
import * as THREE from 'three';

const Slide2: React.FC = () => {
  const cubeRef = useRef<THREE.Mesh>(null);
  const pyramidRef = useRef<THREE.Mesh>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (cubeRef.current) {
      cubeRef.current.position.y = Math.sin(time * 2) * 0.2 + 1;
      cubeRef.current.rotation.y += 0.01;
    }
    
    if (pyramidRef.current) {
      pyramidRef.current.rotation.z = Math.sin(time) * 0.2;
    }
    
    if (sphereRef.current) {
      sphereRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.1);
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.35}
          height={0.15}
          curveSegments={12}
        >
          Synthese Executive
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      {/* Point 1: Green Cube (Performance) */}
      <group position={[-3.5, 1, 0]}>
        <mesh ref={cubeRef}>
          <boxGeometry args={[1, 2, 1]} />
          <meshStandardMaterial
            color="#10b981"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
        <Center position={[0, -1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Performance
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.2}
            height={0.08}
          >
            +29.84%
            <meshStandardMaterial color="#10b981" />
          </Text3D>
        </Center>
        <Center position={[0, -2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            72.5M → 94.2M DH
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Point 2: Red Pyramid (Alert) */}
      <group position={[0, 0.5, 0]}>
        <mesh ref={pyramidRef} rotation={[0, 0, Math.PI]}>
          <coneGeometry args={[1, 2, 4]} />
          <meshStandardMaterial
            color="#ef4444"
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>
        <Center position={[0, -1.8, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Alerte Marge
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
        <Center position={[0, -2.3, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.2}
            height={0.08}
          >
            -0.28%
            <meshStandardMaterial color="#ef4444" />
          </Text3D>
        </Center>
        <Center position={[0, -2.8, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Achats +34.52%
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Point 3: Yellow Sphere (Impact) */}
      <group position={[3.5, 1, 0]}>
        <mesh ref={sphereRef}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            metalness={0.6}
            roughness={0.3}
            wireframe={true}
          />
        </mesh>
        <mesh scale={0.7}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial
            color="#f59e0b"
            metalness={0.6}
            roughness={0.3}
            transparent={true}
            opacity={0.5}
          />
        </mesh>
        <Center position={[0, -1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Impact
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.18}
            height={0.08}
          >
            -900 880 DH
            <meshStandardMaterial color="#f59e0b" />
          </Text3D>
        </Center>
        <Center position={[0, -2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Perte nette
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Background grid */}
      <gridHelper args={[20, 20, "#667eea", "#302b63"]} position={[0, -3.5, 0]} />
    </group>
  );
};

export default Slide2;
