
"use client";

import type {
  Point2D,
  PlatformConfig,
  TrackConfig,
} from "@/app/lib/types/railway";

type PlatformProps = {
  platform: PlatformConfig;
  track: TrackConfig;
  toWorldPoint: (point: Point2D) => [number, number, number];
};

export default function Platform({
  platform,
  track,
  toWorldPoint,
}: PlatformProps) {
  if (track.points.length < 2) {
    return null;
  }

  const startPoint =
    track.points.length > 2 ? track.points[1] : track.points[0];

  const endPoint =
    track.points.length > 2
      ? track.points[track.points.length - 2]
      : track.points[track.points.length - 1];

  const start = toWorldPoint(startPoint);
  const end = toWorldPoint(endPoint);

  const center: [number, number, number] = [
    (start[0] + end[0]) / 2,
    (start[1] + end[1]) / 2,
    0.06,
  ];

  const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
  const angle = Math.atan2(end[1] - start[1], end[0] - start[0]);

  return (
    <group>
      {/* Platform surface */}
      <mesh position={center} rotation={[0, 0, angle]}>
        <boxGeometry args={[length, 0.28, 0.06]} />
        <meshStandardMaterial color="#344256" roughness={0.9} />
      </mesh>

      {/* Yellow platform safety line */}
      <mesh
        position={[center[0], center[1] - 0.13, center[2] + 0.04]}
        rotation={[0, 0, angle]}
      >
        <boxGeometry args={[length, 0.025, 0.015]} />
        <meshBasicMaterial color="#FBBF24" />
      </mesh>
    </group>
  );
}
