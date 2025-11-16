import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center, Line } from '@react-three/drei';
import * as THREE from 'three';

const monthlyData = [
  { month: 'Jan', value: 10.29 },
  { month: 'Fev', value: 8.73 },
  { month: 'Mar', value: 7.86 },
  { month: 'Avr', value: 9.64 },
  { month: 'Mai', value: 8.48 },
  { month: 'Jun', value: 7.92 },
  { month: 'Jul', value: 10.42 },
  { month: 'Aou', value: 7.88 },
  { month: 'Sep', value: 12.95 }
];

const Slide4: React.FC = () => {
  const lineRef = useRef<THREE.Line>(null);
  const peakRef = useRef<THREE.Mesh>(null);

  const points = useMemo(() => {
    return monthlyData.map((data, i) => {
      const x = (i - 4) * 1;
      const y = (data.value - 7) * 0.5;
      return new THREE.Vector3(x, y, 0);
    });
  }, []);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (lineRef.current) {
      lineRef.current.rotation.y = Math.sin(time * 0.3) * 0.05;
    }

    if (peakRef.current) {
      peakRef.current.scale.setScalar(1 + Math.sin(time * 3) * 0.2);
    }
  });

  return (
    <group>
      {/* Title */}
      <Center position={[0, 4.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.28}
          height={0.12}
          curveSegments={12}
        >
          Evolution Mensuelle CA 2025
          <meshStandardMaterial color="#667eea" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>

      {/* 3D Line Chart */}
      <group ref={lineRef}>
        <Line
          points={points}
          color="#10b981"
          lineWidth={3}
          dashed={false}
        />

        {/* Data points */}
        {monthlyData.map((data, i) => {
          const x = (i - 4) * 1;
          const y = (data.value - 7) * 0.5;
          const isPeak = data.value === 12.95;
          
          return (
            <group key={i} position={[x, y, 0]}>
              <mesh ref={isPeak ? peakRef : undefined}>
                <sphereGeometry args={[isPeak ? 0.25 : 0.15, 16, 16]} />
                <meshStandardMaterial
                  color={isPeak ? "#f59e0b" : "#10b981"}
                  emissive={isPeak ? "#f59e0b" : "#10b981"}
                  emissiveIntensity={isPeak ? 0.8 : 0.3}
                />
              </mesh>
              
              {/* Value labels */}
              <Center position={[0, 0.5, 0]}>
                <Text3D
                  font="/fonts/helvetiker_regular.typeface.json"
                  size={0.12}
                  height={0.04}
                >
                  {data.value}M
                  <meshStandardMaterial color={isPeak ? "#f59e0b" : "#ffffff"} />
                </Text3D>
              </Center>

              {/* Month labels */}
              <Center position={[0, -0.8, 0]}>
                <Text3D
                  font="/fonts/helvetiker_regular.typeface.json"
                  size={0.1}
                  height={0.03}
                >
                  {data.month}
                  <meshStandardMaterial color="#aaaaaa" />
                </Text3D>
              </Center>

              {/* Vertical line to base */}
              <mesh position={[0, -1.5, 0]}>
                <cylinderGeometry args={[0.02, 0.02, Math.abs(y + 1.5) * 2, 8]} />
                <meshStandardMaterial
                  color={isPeak ? "#f59e0b" : "#667eea"}
                  transparent={true}
                  opacity={0.3}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Peak annotation */}
      <Center position={[4.5, 3.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_bold.typeface.json"
          size={0.15}
          height={0.06}
        >
          Pic d'activite
          <meshStandardMaterial color="#f59e0b" />
        </Text3D>
      </Center>

      {/* Conclusion */}
      <Center position={[0, -3.5, 0]}>
        <Text3D
          font="/fonts/helvetiker_regular.typeface.json"
          size={0.18}
          height={0.06}
        >
          Activite soutenue mais volatile
          <meshStandardMaterial color="#ffffff" />
        </Text3D>
      </Center>

      {/* Grid base */}
      <gridHelper args={[12, 12, "#667eea", "#302b63"]} position={[0, -3, 0]} />
    </group>
  );
};

export default Slide4;
