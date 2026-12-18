
"use client";

import type { SignalConfig, SignalState } from "@/app/lib/types/railway";

type SignalProps = {
  signal: SignalConfig;
  position: [number, number, number];
  state?: SignalState;
  onToggle?: (signalId: string) => void;
};

export default function Signal({
  signal,
  position,
  state = signal.initialState,
  onToggle,
}: SignalProps) {
  const isGreen = state === "green";
  const signalColor = isGreen ? "#22C55E" : "#EF4444";

  const handleToggle = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    onToggle?.(signal.id);
  };

  return (
    <group position={position}>
      {/* Signal post */}
      <mesh position={[0, -0.18, 0.02]}>
        <cylinderGeometry args={[0.025, 0.035, 0.36, 8]} />
        <meshStandardMaterial color="#64748B" />
      </mesh>

      {/* Clickable signal housing */}
      <mesh
        position={[0, 0.06, 0.04]}
        onClick={handleToggle}
      >
        <boxGeometry args={[0.18, 0.24, 0.1]} />
        <meshStandardMaterial
          color="#111827"
          emissive={signalColor}
          emissiveIntensity={0.12}
        />
      </mesh>

      {/* Clickable signal lamp */}
      <mesh
        position={[0, 0.06, 0.105]}
        onClick={handleToggle}
      >
        <circleGeometry args={[0.055, 16]} />
        <meshBasicMaterial color={signalColor} />
      </mesh>
    </group>
  );
}
