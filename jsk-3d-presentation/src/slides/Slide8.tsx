import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';

const receivables = [
  { name: 'STE DADES SERVICE', amount: 600.60, height: 3 },
  { name: 'STE LAARIF FAMILLY', amount: 313.96, height: 2 },
  { name: 'M.OULAIDI LAHCEN', amount: 210.00, height: 1.5 },
  { name: 'NAFALI TRANSPORT', amount: 147.00, height: 1.2 }
];

const Slide8: React.FC = () => {
  const sirenRef = useRef<THREE.Mesh>(null);
  const stacksRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (sirenRef.current) {
      sirenRef.current.rotation.y += 0.1;
      sirenRef.current.material.emissiveIntensity = 0.5 + Math.sin(time * 5) * 0.5;
    }

    if (stacksRef.current) {
      stacksRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Group) {
          child.position.y = Math.sin(time * 2 + i) * 0.1;
        }
      });
    }
  });

  return (
    <group>
      {/* Title with alarm effect */}
      <Center position={[0, 4.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.35}
          height={0.15}
          curveSegments={12}
        >
          ALERTE CREANCES
          <meshStandardMaterial
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </Text3D>
      </Center>

      <Center position={[0, 3.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.2}
          height={0.08}
        >
          Risque de Tresorerie
          <meshStandardMaterial color="#f59e0b" />
        </Text3D>
      </Center>

      {/* Rotating siren */}
      <mesh ref={sirenRef} position={[0, 4.5, -2]}>
        <coneGeometry args={[0.3, 0.5, 8]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#ef4444"
          emissiveIntensity={0.8}
        />
      </mesh>

      {/* Stacks of invoices */}
      <group ref={stacksRef}>
        {receivables.map((item, i) => {
          const x = (i - 1.5) * 2.5;
          const numPapers = Math.ceil(item.height * 5);
          
          return (
            <group key={i} position={[x, 0, 0]}>
              {/* Stack of papers */}
              {Array.from({ length: numPapers }).map((_, j) => (
                <mesh key={j} position={[0, j * 0.15, 0]}>
                  <boxGeometry args={[0.8, 0.05, 1]} />
                  <meshStandardMaterial
                    color={j % 2 === 0 ? "#ffffff" : "#f0f0f0"}
                    metalness={0.1}
                    roughness={0.8}
                  />
                </mesh>
              ))}

              {/* Warning symbol on top */}
              <mesh position={[0, numPapers * 0.15 + 0.3, 0]}>
                <coneGeometry args={[0.3, 0.5, 3]} />
                <meshStandardMaterial
                  color="#ef4444"
                  emissive="#ef4444"
                  emissiveIntensity={0.6}
                />
              </mesh>

              {/* Amount label */}
              <Center position={[0, numPapers * 0.15 + 0.8, 0]}>
                <Text3D
                  font="/fonts/helvetiker_bold.typeface.json"
                  size={0.18}
                  height={0.06}
                >
                  {item.amount}K
                  <meshStandardMaterial color="#ef4444" />
                </Text3D>
              </Center>

              {/* Client name */}
              <Center position={[0, -0.5, 0]}>
                <Text3D
                  font="/fonts/helvetiker_regular.typeface.json"
                  size={0.1}
                  height={0.03}
                >
                  {item.name.substring(0, 12)}
                  <meshStandardMaterial color="#ffffff" />
                </Text3D>
              </Center>

              {/* Vibration effect base */}
              <mesh position={[0, -0.1, 0]}>
                <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
                <meshStandardMaterial
                  color="#dc2626"
                  transparent={true}
                  opacity={0.3}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Total amount */}
      <group position={[0, -2, 0]}>
        <Center position={[0, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.25}
            height={0.1}
          >
            Total: 1 271.56K DH
            <meshStandardMaterial
              color="#ef4444"
              emissive="#ef4444"
              emissiveIntensity={0.3}
            />
          </Text3D>
        </Center>
      </group>

      {/* Urgency message */}
      <group position={[0, -3, 0]}>
        <Center position={[0, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.18}
            height={0.06}
          >
            URGENCE: Relance Immediate
            <meshStandardMaterial color="#f59e0b" />
          </Text3D>
        </Center>

        {/* Action arrows */}
        {[-1.5, 1.5].map((x, i) => (
          <group key={i} position={[x, -0.7, 0]}>
            <mesh rotation={[0, 0, i === 0 ? Math.PI / 4 : -Math.PI / 4]}>
              <cylinderGeometry args={[0.05, 0.05, 1, 16]} />
              <meshStandardMaterial color="#f59e0b" />
            </mesh>
            <mesh
              position={[i === 0 ? -0.5 : 0.5, -0.5, 0]}
              rotation={[0, 0, i === 0 ? Math.PI / 4 : -Math.PI / 4]}
            >
              <coneGeometry args={[0.1, 0.2, 16]} />
              <meshStandardMaterial color="#f59e0b" />
            </mesh>
          </group>
        ))}
      </group>

      {/* Warning lights around the scene */}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = (i * Math.PI * 2) / 8;
        const radius = 6;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              Math.sin(angle) * 3,
              -2
            ]}
          >
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#ef4444"
              emissiveIntensity={0.8}
            />
          </mesh>
        );
      })}

      {/* Safe/vault visualization */}
      <group position={[0, -4, -1]}>
        <mesh>
          <boxGeometry args={[8, 0.5, 3]} />
          <meshStandardMaterial
            color="#1a1a2e"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      </group>
    </group>
  );
};

export default Slide8;
