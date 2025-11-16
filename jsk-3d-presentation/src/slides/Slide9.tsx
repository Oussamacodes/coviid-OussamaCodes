import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

const Slide9: React.FC = () => {
  const magnifierRef = useRef<THREE.Group>(null);
  const graphRef = useRef<THREE.Group>(null);
  const targetRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (magnifierRef.current) {
      magnifierRef.current.position.y = Math.sin(time * 2) * 0.2;
      magnifierRef.current.rotation.z = Math.sin(time) * 0.1;
    }

    if (graphRef.current) {
      graphRef.current.rotation.y = Math.sin(time * 0.5) * 0.1;
    }

    if (targetRef.current) {
      targetRef.current.rotation.z += 0.02;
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
          Axe 1: Prix et Marge
          <meshStandardMaterial color="#10b981" />
        </Text3D>
      </Center>

      {/* Action 1: Magnifying glass scanning products */}
      <group position={[-3.5, 1, 0]}>
        <Center position={[0, 1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            Action 1
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        <group ref={magnifierRef}>
          {/* Magnifying glass */}
          <mesh rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.6, 0.08, 16, 32]} />
            <meshStandardMaterial color="#3b82f6" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 4]} position={[0, 0, 0]}>
            <circleGeometry args={[0.6, 32]} />
            <meshStandardMaterial
              color="#3b82f6"
              transparent={true}
              opacity={0.3}
            />
          </mesh>
          <mesh position={[-0.6, -0.6, 0]} rotation={[0, 0, Math.PI / 4]}>
            <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
            <meshStandardMaterial color="#3b82f6" metalness={0.8} roughness={0.2} />
          </mesh>

          {/* Products being scanned */}
          {[-0.3, 0, 0.3].map((offset, i) => (
            <mesh key={i} position={[offset, -1.5, 0]}>
              <boxGeometry args={[0.2, 0.3, 0.2]} />
              <meshStandardMaterial color="#f59e0b" />
            </mesh>
          ))}
        </group>

        <Center position={[0, -2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Audit produits
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
        <Center position={[0, -3, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.1}
            height={0.03}
          >
            a marge negative
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Action 2: Price adjustment graph */}
      <group position={[0, 0.5, 0]}>
        <Center position={[0, 1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            Action 2
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        <group ref={graphRef}>
          {/* Price bars showing adjustment */}
          {[
            { month: 'Fev', before: 0.8, after: 1.2, x: -1.5 },
            { month: 'Mar', before: 0.7, after: 1.1, x: -0.5 },
            { month: 'Mai', before: 0.75, after: 1.15, x: 0.5 },
            { month: 'Jun', before: 0.85, after: 1.25, x: 1.5 }
          ].map((item, i) => (
            <group key={i} position={[item.x, 0, 0]}>
              {/* Before (red) */}
              <mesh position={[-0.15, item.before / 2 - 0.5, 0]}>
                <boxGeometry args={[0.2, item.before, 0.2]} />
                <meshStandardMaterial color="#ef4444" />
              </mesh>
              
              {/* After (green) */}
              <mesh position={[0.15, item.after / 2 - 0.5, 0]}>
                <boxGeometry args={[0.2, item.after, 0.2]} />
                <meshStandardMaterial color="#10b981" />
              </mesh>

              {/* Arrow showing increase */}
              <mesh position={[0, 0.5, 0]}>
                <coneGeometry args={[0.1, 0.2, 16]} />
                <meshStandardMaterial color="#10b981" />
              </mesh>

              {/* Month label */}
              <Center position={[0, -1.2, 0]}>
                <Text3D
                  font="/fonts/helvetiker_regular.typeface.json"
                  size={0.08}
                  height={0.03}
                >
                  {item.month}
                  <meshStandardMaterial color="#aaaaaa" />
                </Text3D>
              </Center>
            </group>
          ))}
        </group>

        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Ajustement prix
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
        <Center position={[0, -2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.1}
            height={0.03}
          >
            mois critiques
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Objective: Target lock */}
      <group position={[3.5, 1, 0]}>
        <Center position={[0, 1.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            Objectif
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Target circles */}
        <mesh ref={targetRef}>
          <torusGeometry args={[0.8, 0.08, 16, 32]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.5}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[0.5, 0.06, 16, 32]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.7}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={1}
          />
        </mesh>

        {/* Lock symbol */}
        <mesh position={[0, -0.8, 0]}>
          <boxGeometry args={[0.4, 0.5, 0.2]} />
          <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.4, 0.15]}>
          <torusGeometry args={[0.2, 0.05, 16, 32, Math.PI]} />
          <meshStandardMaterial color="#10b981" metalness={0.8} roughness={0.2} />
        </mesh>

        <Center position={[0, -2, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.2}
            height={0.08}
          >
            Rentabilite
            <meshStandardMaterial color="#10b981" />
          </Text3D>
        </Center>
        <Center position={[0, -2.6, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Marge > 5%
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Workshop tools floating */}
      {[
        { pos: [-5, 3, -1], size: 0.2 },
        { pos: [5, 2.5, -1], size: 0.15 },
        { pos: [-4.5, -2, -1], size: 0.18 },
        { pos: [5, -1.5, -1], size: 0.16 }
      ].map((tool, i) => (
        <mesh key={i} position={tool.pos}>
          <boxGeometry args={[tool.size, tool.size, tool.size]} />
          <meshStandardMaterial
            color="#667eea"
            transparent={true}
            opacity={0.3}
          />
        </mesh>
      ))}
    </group>
  );
};

export default Slide9;
