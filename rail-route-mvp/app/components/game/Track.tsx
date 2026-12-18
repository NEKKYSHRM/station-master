
"use client";

import { Line } from "@react-three/drei";
import type { TrackConfig } from "@/app/lib/types/railway";

type TrackProps = {
  track: TrackConfig;
  points: [number, number, number][];
};

export default function Track({ track, points }: TrackProps) {
  const isMainTrack = track.type === "main";

  const bedWidth = isMainTrack ? 8 : 7;
  const railWidth = isMainTrack ? 3 : 2.5;

  return (
    <group>
      {/* Dark track bed */}
      <Line
        points={points}
        color="#080D16"
        lineWidth={bedWidth}
        worldUnits={false}
      />

      {/* Rails */}
      <Line
        points={points}
        color={isMainTrack ? "#A7B3C5" : "#8494A9"}
        lineWidth={railWidth}
        worldUnits={false}
      />

      {/* Subtle highlight */}
      <Line
        points={points}
        color="#D5DEE9"
        lineWidth={0.7}
        transparent
        opacity={0.45}
        worldUnits={false}
      />
    </group>
  );
}
