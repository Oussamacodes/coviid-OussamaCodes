import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Line } from '@react-three/drei';
import * as THREE from 'three';

const clients = [
  { name: 'STE MMG SERVICE', value: 7.91, color: '#3b82f6', position: [-3, 1, 0] },
  { name: 'STE MENASTA', value: 5.66, color: '#10b981', position: [-1.5, 1.5, 0] },
  { name: 'STR ALLAMI', value: 5.12, color: '#f59e0b', position: [0, 0.5, 0] },
  { name: 'AIT SAID LARBI', value: 4.90, color: '#ef4444', position: [1.5, 1.2, 0] },
  { name: 'STE BAHAT', value: 4.10, color: '#8b5cf6', position: [3, 0.8, 0] }
];

const Slide7: React.FC = () => {
  const networkRef = useRef<THREE.Group>(null);
  const centerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (networkRef.current) {
      networkRef.current.rotation.y = Math.sin(time * 0.3) * 0.1;
    }

    if (centerRef.current) {
      centerRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.1);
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
          Partenaires Cles
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      <Center position={[0, 3.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.18}
          height={0.08}
        >
          Top 5 Clients 2025
          <meshStandardMaterial color="#ffffff" />
        </Text3D>
      </Center>

      {/* Network visualization */}
      <group ref={networkRef}>
        {/* Center hub */}
        <mesh ref={centerRef} position={[0, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial
            color="#667eea"
            emissive="#667eea"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        <Center position={[0, 0, 0.6]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.05}
          >
            JSK
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* Client buildings and connections */}
        {clients.map((client, i) => {
          const [x, y, z] = client.position;
          const height = client.value * 0.3;
          
          return (
            <group key={i}>
              {/* Connection line */}
              <Line
                points={[
                  new THREE.Vector3(0, 0, 0),
                  new THREE.Vector3(x, y, z)
                ]}
                color={client.color}
                lineWidth={2}
                dashed={false}
              />

              {/* Building */}
              <group position={[x, y, z]}>
                <mesh position={[0, height / 2, 0]}>
                  <boxGeometry args={[0.6, height, 0.6]} />
                  <meshStandardMaterial
                    color={client.color}
                    metalness={0.6}
                    roughness={0.3}
                  />
                </mesh>

                {/* Roof */}
                <mesh position={[0, height, 0]}>
                  <coneGeometry args={[0.4, 0.3, 4]} />
                  <meshStandardMaterial
                    color={client.color}
                    metalness={0.8}
                    roughness={0.2}
                  />
                </mesh>

                {/* Value label */}
                <Center position={[0, height + 0.6, 0]}>
                  <Text3D
                    font="/fonts/helvetiker_bold.typeface.json"
                    size={0.15}
                    height={0.05}
                  >
                    {client.value}M
                    <meshStandardMaterial color={client.color} />
                  </Text3D>
                </Center>

                {/* Client name */}
                <Center position={[0, -0.5, 0]}>
                  <Text3D
                    font="/fonts/helvetiker_regular.typeface.json"
                    size={0.08}
                    height={0.03}
                  >
                    {client.name.substring(0, 15)}
                    <meshStandardMaterial color="#ffffff" />
                  </Text3D>
                </Center>

                {/* Pulsing indicator */}
                <mesh position={[0, height + 0.3, 0]}>
                  <sphereGeometry args={[0.1, 16, 16]} />
                  <meshStandardMaterial
                    color={client.color}
                    emissive={client.color}
                    emissiveIntensity={0.8}
                  />
                </mesh>
              </group>
            </group>
          );
        })}
      </group>

      {/* Statistics */}
      <group position={[0, -2.5, 0]}>
        <Center position={[-2, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.2}
            height={0.08}
          >
            Top 10: 42.5%
            <meshStandardMaterial color="#10b981" />
          </Text3D>
        </Center>

        <Center position={[-2, -0.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            du CA total
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>

        <Center position={[2, 0, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.2}
            height={0.08}
          >
            27.69M DH
            <meshStandardMaterial color="#667eea" />
          </Text3D>
        </Center>

        <Center position={[2, -0.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.12}
            height={0.04}
          >
            Top 5 cumule
            <meshStandardMaterial color="#aaaaaa" />
          </Text3D>
        </Center>
      </group>

      {/* Recommendation */}
      <Center position={[0, -3.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.15}
          height={0.05}
        >
          Renforcer les relations cles
          <meshStandardMaterial color="#ffffff" />
        </Text3D>
      </Center>

      {/* Orbital rings */}
      {[2, 3, 4].map((radius, i) => (
        <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.02, 16, 100]} />
          <meshStandardMaterial
            color="#667eea"
            transparent={true}
            opacity={0.2 - i * 0.05}
          />
        </mesh>
      ))}
    </group>
  );
};

export default Slide7;
