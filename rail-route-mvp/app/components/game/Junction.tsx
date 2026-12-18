
"use client";

import { Line } from "@react-three/drei";

import type {
  JunctionConfig,
  JunctionRoute,
} from "@/app/lib/types/railway";
import { useGameStore } from "@/app/lib/game-store";

type JunctionProps = {
  junction: JunctionConfig;
  position: [number, number, number];
  branchAngle?: number;
};

export default function Junction({
  junction,
  position,
  branchAngle = Math.PI / 4,
}: JunctionProps) {
  const route = useGameStore(
    (state) =>
      state.junctionRoutes[junction.id] ?? junction.initialRoute,
  );

  const toggleJunction = useGameStore(
    (state) => state.toggleJunction,
  );

  const isMain = route === "main";

  const mainColor = isMain ? "#22C55E" : "#64748B";
  const branchColor = isMain ? "#64748B" : "#22C55E";

  const branchEnd: [number, number, number] = [
    Math.cos(branchAngle) * 0.3,
    Math.sin(branchAngle) * 0.3,
    0.03,
  ];

  const leverAngle = isMain ? 0 : branchAngle;

  const leverEnd: [number, number, number] = [
    Math.cos(leverAngle) * 0.13,
    Math.sin(leverAngle) * 0.13,
    0.09,
  ];

  return (
    <group position={position}>
      {/* Main straight route */}
      <Line
        points={[
          [-0.3, 0, 0.02],
          [0.3, 0, 0.02],
        ]}
        color={mainColor}
        lineWidth={isMain ? 4 : 2}
        worldUnits={false}
      />

      {/* Branch leading towards the platform */}
      <Line
        points={[
          [0, 0, 0.025],
          branchEnd,
        ]}
        color={branchColor}
        lineWidth={isMain ? 2 : 4}
        worldUnits={false}
      />

      {/* Switch base */}
      <mesh position={[0, 0, 0.06]}>
        <circleGeometry args={[0.105, 24]} />
        <meshBasicMaterial color="#111827" />
      </mesh>

      {/* Switch lever */}
      <Line
        points={[
          [0, 0, 0.09],
          leverEnd,
        ]}
        color="#FBBF24"
        lineWidth={4}
        worldUnits={false}
      />

      {/* Lever endpoint */}
      <mesh position={leverEnd}>
        <circleGeometry args={[0.045, 16]} />
        <meshBasicMaterial color="#FBBF24" />
      </mesh>

      {/* Route indicator: green means selected */}
      <mesh
        position={[
          isMain ? -0.19 : branchEnd[0] * 0.65,
          isMain ? -0.12 : branchEnd[1] * 0.65,
          0.08,
        ]}
      >
        <circleGeometry args={[0.045, 16]} />
        <meshBasicMaterial color={mainColor} />
      </mesh>

      {/* Invisible click target */}
      <mesh
        position={[0, 0, 0.14]}
        onClick={(event) => {
          event.stopPropagation();
          toggleJunction(junction.id);
        }}
      >
        <circleGeometry args={[0.2, 24]} />
        <meshBasicMaterial
          color="#FFFFFF"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
