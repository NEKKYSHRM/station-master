
"use client";

import type { TrainConfig } from "@/app/lib/types/railway";

type TrainProps = {
  train: TrainConfig;
  position: [number, number, number];
  rotation?: number;
  onClick?: (trainId: string) => void;
};

export default function Train({
  train,
  position,
  rotation = 0,
  onClick,
}: TrainProps) {
  return (
    <group position={position} rotation={[0, 0, rotation]}>
      {/* Train body */}
      <mesh
        position={[0, 0.08, 0.16]}
        onClick={(event) => {
          event.stopPropagation();
          onClick?.(train.id);
        }}
      >
        <boxGeometry args={[0.48, 0.2, 0.16]} />
        <meshStandardMaterial
          color={train.color}
          roughness={0.55}
        />
      </mesh>

      {/* Driver cabin */}
      <mesh position={[0.15, 0.08, 0.17]}>
        <boxGeometry args={[0.12, 0.15, 0.17]} />
        <meshStandardMaterial
          color="#DCE6F2"
          roughness={0.45}
        />
      </mesh>

      {/* Headlight */}
      <mesh position={[0.245, 0.08, 0.18]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshBasicMaterial color="#FDE68A" />
      </mesh>

      {/* Wheels */}
      {[-0.15, 0.15].map((x) => (
        <mesh key={x} position={[x, -0.035, 0.17]}>
          <cylinderGeometry args={[0.045, 0.045, 0.19, 10]} />
          <meshStandardMaterial color="#111827" />
        </mesh>
      ))}
    </group>
  );
}
