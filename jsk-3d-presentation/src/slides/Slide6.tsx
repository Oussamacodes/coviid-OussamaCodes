import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Torus } from '@react-three/drei';
import * as THREE from 'three';

const Slide6: React.FC = () => {
  const gaugeRef = useRef<THREE.Mesh>(null);
  const circleRef = useRef<THREE.Mesh>(null);
  const arrowRef = useRef<THREE.Mesh>(null);
  const targetRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (gaugeRef.current) {
      gaugeRef.current.rotation.z = Math.sin(time * 2) * 0.1 - Math.PI / 2;
    }

    if (circleRef.current) {
      circleRef.current.rotation.z += 0.01;
    }

    if (arrowRef.current) {
      arrowRef.current.position.y = 0.5 + Math.sin(time * 2) * 0.2;
    }

    if (targetRef.current) {
      targetRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.1);
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.32}
          height={0.15}
          curveSegments={12}
        >
          Probleme Central
          <meshStandardMaterial color="#ef4444" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      <Center position={[0, 3.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.28}
          height={0.12}
          curveSegments={12}
        >
          Marge Brute Negative
          <meshStandardMaterial color="#dc2626" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      {/* Gauge visualization */}
      <group position={[-3, 0.5, 0]}>
        {/* Outer ring */}
        <mesh ref={circleRef}>
          <torusGeometry args={[1.5, 0.1, 16, 100]} />
          <meshStandardMaterial color="#ef4444" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Inner danger zone */}
        <mesh>
          <torusGeometry args={[1.3, 0.05, 16, 100, Math.PI]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#dc2626"
            emissiveIntensity={0.5}
          />
        </mesh>

        {/* Gauge needle */}
        <group ref={gaugeRef} rotation={[0, 0, -Math.PI / 2]}>
          <mesh position={[0.75, 0, 0]}>
            <boxGeometry args={[1.5, 0.05, 0.05]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          <mesh position={[1.5, 0, 0]}>
            <coneGeometry args={[0.1, 0.2, 8]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </group>

        {/* Center point */}
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>

        <Center position={[0, -2.2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.4}
            height={0.15}
          >
            -0.28%
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.3} />
          </Text3D>
        </Center>
      </group>

      {/* Explanation diagram */}
      <group position={[0, 0, 0]}>
        <Center position={[0, 1, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Explication
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Cost circle */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.2, 32]} />
          <meshStandardMaterial color="#ef4444" metalness={0.5} roughness={0.3} />
        </mesh>
        <Center position={[0, 0.3, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.12}
            height={0.04}
          >
            Cout d'achat
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Price circle (smaller) */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.6, 0.6, 0.2, 32]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.3} />
        </mesh>
        <Center position={[0, -0.2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.1}
            height={0.04}
          >
            Prix vente
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        <Center position={[0, -1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Vente < Cout
            <meshStandardMaterial color="#ef4444" />
          </Text3D>
        </Center>
      </group>

      {/* Recommendation */}
      <group position={[3.5, 0.5, 0]}>
        <Center position={[0, 1, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Objectif
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Target */}
        <mesh ref={targetRef}>
          <torusGeometry args={[0.8, 0.15, 16, 100]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.4}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[0.5, 0.1, 16, 100]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.6}
          />
        </mesh>

        {/* Arrow pointing up */}
        <group ref={arrowRef}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.05, 0.05, 1, 16]} />
            <meshStandardMaterial color="#10b981" />
          </mesh>
          <mesh position={[0, 1, 0]}>
            <coneGeometry args={[0.15, 0.3, 16]} />
            <meshStandardMaterial color="#10b981" />
          </mesh>
        </group>

        <Center position={[0, -1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.25}
            height={0.1}
          >
            +5%
            <meshStandardMaterial color="#10b981" />
          </Text3D>
        </Center>
        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Marge cible
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Warning lights */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[
            Math.cos((i * Math.PI) / 2) * 6,
            Math.sin((i * Math.PI) / 2) * 4,
            -1
          ]}
        >
          <sphereGeometry args={[0.2, 16, 16]} />
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
};

export default Slide6;
