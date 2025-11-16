import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Float } from '@react-three/drei';
import * as THREE from 'three';

const milestones = [
  { quarter: 'Q1 2026', action: 'Prix & Achats', color: '#10b981', x: -3 },
  { quarter: 'Q2 2026', action: 'Tresorerie', color: '#3b82f6', x: -1 },
  { quarter: 'Q3 2026', action: 'Optimisation', color: '#f59e0b', x: 1 },
  { quarter: 'Q4 2026', action: 'Croissance', color: '#8b5cf6', x: 3 }
];

const Slide11: React.FC = () => {
  const globeRef = useRef<THREE.Mesh>(null);
  const timelineRef = useRef<THREE.Group>(null);
  const doorRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (globeRef.current) {
      globeRef.current.rotation.y += 0.005;
      globeRef.current.position.y = Math.sin(time * 0.5) * 0.2;
    }

    if (timelineRef.current) {
      timelineRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Group) {
          child.position.y = Math.sin(time * 2 + i * 0.5) * 0.1;
        }
      });
    }

    if (doorRef.current && time > 2) {
      const openAmount = Math.min((time - 2) * 0.5, Math.PI / 3);
      doorRef.current.children[0].rotation.y = -openAmount;
      doorRef.current.children[1].rotation.y = openAmount;
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4.5, 0]}>
        <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.35}
            height={0.15}
            curveSegments={12}
          >
            Synthese Finale
            <meshStandardMaterial
              color="#667eea"
              metalness={0.8}
              roughness={0.2}
            />
          </Text3D>
        </Float>
      </Center>

      <Center position={[0, 3.8, 0]}>
        <Float speed={2} rotationIntensity={0.3} floatIntensity={0.3}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.22}
            height={0.1}
          >
            Calendrier d'Actions 2026
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Float>
      </Center>

      {/* Stabilizing globe */}
      <mesh ref={globeRef} position={[0, 2, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color="#10b981"
          wireframe={true}
          transparent={true}
          opacity={0.6}
        />
      </mesh>

      <mesh position={[0, 2, 0]}>
        <sphereGeometry args={[0.6, 32, 32]} />
        <meshStandardMaterial
          color="#10b981"
          transparent={true}
          opacity={0.2}
        />
      </mesh>

      {/* Timeline with milestones */}
      <group ref={timelineRef} position={[0, 0, 0]}>
        {/* Timeline bar */}
        <mesh>
          <cylinderGeometry args={[0.05, 0.05, 7, 16]} />
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 7, 16]} />
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Milestones */}
        {milestones.map((milestone, i) => (
          <group key={i} position={[milestone.x, 0, 0]}>
            {/* Milestone marker */}
            <mesh>
              <sphereGeometry args={[0.25, 16, 16]} />
              <meshStandardMaterial
                color={milestone.color}
                emissive={milestone.color}
                emissiveIntensity={0.5}
              />
            </mesh>

            {/* Light beam */}
            <mesh position={[0, 1.5, 0]}>
              <cylinderGeometry args={[0.02, 0.15, 3, 16]} />
              <meshStandardMaterial
                color={milestone.color}
                transparent={true}
                opacity={0.4}
              />
            </mesh>

            {/* Quarter label */}
            <Center position={[0, 0.7, 0]}>
              <Text3D
                font="/fonts/helvetiker_bold.typeface.json"
                size={0.12}
                height={0.04}
              >
                {milestone.quarter}
                <meshStandardMaterial color={milestone.color} />
              </Text3D>
            </Center>

            {/* Action label */}
            <Center position={[0, -0.7, 0]}>
              <Text3D
                font="/fonts/helvetiker_regular.typeface.json"
                size={0.1}
                height={0.03}
              >
                {milestone.action}
                <meshStandardMaterial color="#ffffff" />
              </Text3D>
            </Center>

            {/* Connecting line to timeline */}
            <mesh position={[0, -0.5, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
              <meshStandardMaterial
                color={milestone.color}
                transparent={true}
                opacity={0.5}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Door opening to future */}
      <group ref={doorRef} position={[0, -2.5, -2]}>
        {/* Left door */}
        <mesh position={[-0.5, 0, 0]}>
          <boxGeometry args={[1, 2, 0.1]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Right door */}
        <mesh position={[0.5, 0, 0]}>
          <boxGeometry args={[1, 2, 0.1]} />
          <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.3} />
        </mesh>

        {/* Light from future */}
        <mesh position={[0, 0, -0.5]}>
          <coneGeometry args={[1.5, 3, 32]} />
          <meshStandardMaterial
            color="#667eea"
            transparent={true}
            opacity={0.3}
            emissive="#667eea"
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>

      {/* Call to action */}
      <Center position={[0, -3.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.2}
          height={0.08}
        >
          Cap vers la Rentabilite
          <meshStandardMaterial
            color="#10b981"
            emissive="#10b981"
            emissiveIntensity={0.3}
          />
        </Text3D>
      </Center>

      {/* Success metrics */}
      <group position={[0, -4.5, 0]}>
        <Center position={[-2, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.12}
            height={0.04}
          >
            Marge > 5%
            <meshStandardMaterial color="#10b981" />
          </Text3D>
        </Center>

        <Center position={[0, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.12}
            height={0.04}
          >
            BFR Optimise
            <meshStandardMaterial color="#3b82f6" />
          </Text3D>
        </Center>

        <Center position={[2, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.12}
            height={0.04}
          >
            CA Profitable
            <meshStandardMaterial color="#f59e0b" />
          </Text3D>
        </Center>
      </group>

      {/* Floating success particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <Float key={i} speed={2 + Math.random() * 2} rotationIntensity={0.5}>
          <mesh position={[
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 8,
            (Math.random() - 0.5) * 3
          ]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial
              color={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 4)]}
              emissive={['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'][Math.floor(Math.random() * 4)]}
              emissiveIntensity={0.6}
            />
          </mesh>
        </Float>
      ))}

      {/* Calendar grid in background */}
      <mesh position={[0, 0, -3]} rotation={[0, 0, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial
          color="#1a1a2e"
          transparent={true}
          opacity={0.2}
          wireframe={true}
        />
      </mesh>
    </group>
  );
};

export default Slide11;
