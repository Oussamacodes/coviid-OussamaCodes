import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Line } from '@react-three/drei';
import * as THREE from 'three';

const purchaseData = [
  { month: 'Jan', value: 7.40 },
  { month: 'Fev', value: 9.59 },
  { month: 'Mar', value: 8.53 },
  { month: 'Avr', value: 9.19 },
  { month: 'Mai', value: 8.94 },
  { month: 'Jun', value: 9.38 },
  { month: 'Jul', value: 10.40 },
  { month: 'Aou', value: 6.84 },
  { month: 'Sep', value: 12.60 }
];

const Slide5: React.FC = () => {
  const bar2024Ref = useRef<THREE.Mesh>(null);
  const bar2025Ref = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Group>(null);

  const points = useMemo(() => {
    return purchaseData.map((data, i) => {
      const x = (i - 4) * 0.8;
      const y = (data.value - 7) * 0.4 - 1;
      return new THREE.Vector3(x, y, 0);
    });
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (bar2024Ref.current && time < 2) {
      bar2024Ref.current.scale.y = Math.min(time / 2, 1);
    }
    
    if (bar2025Ref.current && time > 1 && time < 3) {
      bar2025Ref.current.scale.y = Math.min((time - 1) / 2, 1);
    }

    if (lineRef.current) {
      lineRef.current.rotation.y = Math.sin(time * 0.3) * 0.03;
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4.8, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.3}
          height={0.12}
          curveSegments={12}
        >
          Analyse des Achats 2025
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      {/* Annual Comparison */}
      <group position={[-4, 2, 0]}>
        <Center position={[0, 2, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Comparaison Annuelle
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        {/* 2024 Bar */}
        <group position={[-0.8, -1, 0]}>
          <mesh ref={bar2024Ref} position={[0, 0.7, 0]}>
            <boxGeometry args={[0.6, 1.4, 0.6]} />
            <meshStandardMaterial color="#ef4444" metalness={0.5} roughness={0.3} />
          </mesh>
          <Center position={[0, 1.6, 0]}>
            <Text3D
              font="/fonts/helvetiker_bold.typeface.json"
              size={0.12}
              height={0.05}
            >
              70.2M
              <meshStandardMaterial color="#ef4444" />
            </Text3D>
          </Center>
          <Center position={[0, -0.5, 0]}>
            <Text3D
              font="/fonts/helvetiker_regular.typeface.json"
              size={0.1}
              height={0.04}
            >
              2024
              <meshStandardMaterial color="#aaaaaa" />
            </Text3D>
          </Center>
        </group>

        {/* 2025 Bar */}
        <group position={[0.8, -1, 0]}>
          <mesh ref={bar2025Ref} position={[0, 0.95, 0]}>
            <boxGeometry args={[0.6, 1.9, 0.6]} />
            <meshStandardMaterial color="#dc2626" metalness={0.5} roughness={0.3} />
          </mesh>
          <Center position={[0, 2.1, 0]}>
            <Text3D
              font="/fonts/helvetiker_bold.typeface.json"
              size={0.12}
              height={0.05}
            >
              94.4M
              <meshStandardMaterial color="#dc2626" />
            </Text3D>
          </Center>
          <Center position={[0, -0.5, 0]}>
            <Text3D
              font="/fonts/helvetiker_regular.typeface.json"
              size={0.1}
              height={0.04}
            >
              2025
              <meshStandardMaterial color="#aaaaaa" />
            </Text3D>
          </Center>
        </group>

        <Center position={[0, -1.8, 0]}>
          <Text3D
            font="/fonts/helvetiker_bold.typeface.json"
            size={0.15}
            height={0.06}
          >
            +34.52%
            <meshStandardMaterial color="#dc2626" />
          </Text3D>
        </Center>
      </group>

      {/* Monthly Evolution */}
      <group ref={lineRef} position={[1.5, -1, 0]}>
        <Center position={[0, 2.5, 0]}>
          <Text3D
            font="/fonts/helvetiker_regular.typeface.json"
            size={0.15}
            height={0.05}
          >
            Evolution Mensuelle
            <meshStandardMaterial color="#ffffff" />
          </Text3D>
        </Center>

        <Line
          points={points}
          color="#ef4444"
          lineWidth={2}
          dashed={false}
        />

        {purchaseData.map((data, i) => {
          const x = (i - 4) * 0.8;
          const y = (data.value - 7) * 0.4;
          const isPeak = data.value > 10;
          
          return (
            <group key={i} position={[x, y, 0]}>
              <mesh>
                <sphereGeometry args={[isPeak ? 0.15 : 0.1, 16, 16]} />
                <meshStandardMaterial
                  color={isPeak ? "#dc2626" : "#ef4444"}
                  emissive={isPeak ? "#dc2626" : "#ef4444"}
                  emissiveIntensity={isPeak ? 0.6 : 0.2}
                />
              </mesh>
              
              {isPeak && (
                <Center position={[0, 0.4, 0]}>
                  <Text3D
                    font="/fonts/helvetiker_bold.typeface.json"
                    size={0.08}
                    height={0.03}
                  >
                    {data.value}M
                    <meshStandardMaterial color="#dc2626" />
                  </Text3D>
                </Center>
              )}
            </group>
          );
        })}
      </group>

      {/* Conclusion */}
      <Center position={[0, -3.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.18}
          height={0.06}
        >
          Pics d'achats degradent la marge
          <meshStandardMaterial color="#ef4444" />
        </Text3D>
      </Center>

      {/* Background */}
      <mesh position={[0, 0, -2]} rotation={[0, 0, 0]}>
        <planeGeometry args={[15, 10]} />
        <meshStandardMaterial
          color="#1a1a2e"
          transparent={true}
          opacity={0.2}
        />
      </mesh>
    </group>
  );
};

export default Slide5;
