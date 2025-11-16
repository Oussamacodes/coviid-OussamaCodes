import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

const Slide10: React.FC = () => {
  const balanceRef = useRef<THREE.Group>(null);
  const gearRef = useRef<THREE.Mesh>(null);
  const flowRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (balanceRef.current) {
      balanceRef.current.rotation.z = Math.sin(time) * 0.1;
    }

    if (gearRef.current) {
      gearRef.current.rotation.z += 0.02;
    }

    if (flowRef.current) {
      flowRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh) {
          child.position.x = Math.sin(time * 2 + i) * 0.2;
        }
      });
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
          Recommandations
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      <Center position={[0, 3.9, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.2}
          height={0.08}
        >
          Axe 2: Achats et Tresorerie
          <meshStandardMaterial color="#f59e0b" />
        </Text3D>
      </Center>

      {/* Point 1: Supplier debt balance */}
      <group position={[-3.5, 1, 0]}>
        <Center position={[0, 1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            Fournisseur
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        <group ref={balanceRef}>
          {/* Balance beam */}
          <mesh>
            <boxGeometry args={[2, 0.1, 0.1]} />
            <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Support */}
          <mesh position={[0, -0.3, 0]}>
            <coneGeometry args={[0.2, 0.5, 3]} />
            <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Left side - OKAY ENERGY debt */}
          <group position={[-0.8, -0.5, 0]}>
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.5, 16]} />
              <meshStandardMaterial color="#ef4444" />
            </mesh>
            <mesh position={[0, -0.5, 0]}>
              <boxGeometry args={[0.4, 0.4, 0.4]} />
              <meshStandardMaterial color="#ef4444" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>

          {/* Right side - lighter */}
          <group position={[0.8, 0.2, 0]}>
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.3, 16]} />
              <meshStandardMaterial color="#10b981" />
            </mesh>
            <mesh position={[0, -0.3, 0]}>
              <boxGeometry args={[0.3, 0.3, 0.3]} />
              <meshStandardMaterial color="#10b981" metalness={0.6} roughness={0.3} />
            </mesh>
          </group>
        </group>

        <Center position={[0, -1.8, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.12}
            height={0.04}
          >
            OKAY ENERGY
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>
        <Center position={[0, -2.3, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            984 711 DH
            <meshStandardMaterial color="#ef4444" />
          </Text3D>
        </Center>
      </group>

      {/* Point 2: Gear for renegotiation */}
      <group position={[0, 0.5, 0]}>
        <Center position={[0, 1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            Action Achats
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Main gear */}
        <mesh ref={gearRef}>
          <cylinderGeometry args={[0.8, 0.8, 0.2, 8]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Gear teeth */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 8;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.9, 0, Math.sin(angle) * 0.9]}
              rotation={[0, angle, 0]}
            >
              <boxGeometry args={[0.2, 0.2, 0.3]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
            </mesh>
          );
        })}

        {/* Center hub */}
        <mesh>
          <cylinderGeometry args={[0.3, 0.3, 0.25, 16]} />
          <meshStandardMaterial color="#dc7609" metalness={0.9} roughness={0.1} />
        </mesh>

        <Center position={[0, -1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Renegocier
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.14}
            height={0.05}
          >
            +34.52%
            <meshStandardMaterial color="#ef4444" />
          </Text3D>
        </Center>
        <Center position={[0, -2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.1}
            height={0.03}
          >
            Croissance achats
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Point 3: Cash flow acceleration */}
      <group position={[3.5, 1, 0]}>
        <Center position={[0, 1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            Tresorerie
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        <group ref={flowRef}>
          {/* Cash flow particles */}
          {Array.from({ length: 6 }).map((_, i) => (
            <mesh key={i} position={[0, 0.5 - i * 0.3, 0]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color="#10b981"
                emissive="#10b981"
                emissiveIntensity={0.5}
              />
            </mesh>
          ))}

          {/* Flow arrows */}
          {[0, 1, 2].map((i) => (
            <mesh key={i} position={[0, -0.3 - i * 0.5, 0]}>
              <coneGeometry args={[0.1, 0.2, 16]} />
              <meshStandardMaterial
                color="#10b981"
                emissive="#10b981"
                emissiveIntensity={0.6}
              />
            </mesh>
          ))}

          {/* Acceleration lines */}
          {[-0.3, 0.3].map((x, i) => (
            <mesh key={i} position={[x, 0, 0]}>
              <boxGeometry args={[0.05, 2, 0.05]} />
              <meshStandardMaterial
                color="#10b981"
                transparent={true}
                opacity={0.3}
              />
            </mesh>
          ))}
        </group>

        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Accelerer
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
        <Center position={[0, -2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.1}
            height={0.03}
          >
            recouvrement
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Factory/conveyor visualization */}
      <group position={[0, -3.5, 0]}>
        <Center position={[0, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.16}
            height={0.06}
          >
            Optimiser la chaine d'approvisionnement
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Conveyor belt */}
        <mesh position={[0, -0.7, 0]}>
          <boxGeometry args={[6, 0.1, 0.5]} />
          <meshStandardMaterial color="#667eea" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Conveyor rollers */}
        {[-2, -1, 0, 1, 2].map((x, i) => (
          <mesh key={i} position={[x, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.5, 16]} />
            <meshStandardMaterial color="#8b5cf6" metalness={0.8} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export default Slide10;
