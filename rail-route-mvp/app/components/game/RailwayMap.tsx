
"use client";

import { useEffect } from "react";
import type { Point2D, StationConfig } from "@/app/lib/types/railway";

import Junction from "@/app/components/game/Junction";
import Platform from "@/app/components/game/Platform";
import Signal from "@/app/components/game/Signal";
import Track from "@/app/components/game/Track";
import Train from "@/app/components/game/Train";
import { useGameStore } from "@/app/lib/game-store";

type RailwayMapProps = {
  station: StationConfig;
};

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 600;
const WORLD_WIDTH = 14;
const WORLD_HEIGHT = 8.4;

function toWorldPoint(point: Point2D): [number, number, number] {
  return [
    (point.x / MAP_WIDTH) * WORLD_WIDTH - WORLD_WIDTH / 2,
    WORLD_HEIGHT / 2 - (point.y / MAP_HEIGHT) * WORLD_HEIGHT,
    0,
  ];
}

function getTrackPoint(
  station: StationConfig,
  trackId: string,
  position: number,
): [number, number, number] {
  const track = station.tracks.find((item) => item.id === trackId);

  if (!track || track.points.length === 0) {
    return [0, 0, 0.2];
  }

  const points = track.points.map(toWorldPoint);

  if (points.length === 1) {
    return [points[0][0], points[0][1], 0.2];
  }

  const lengths = points.slice(1).map((point, index) =>
    Math.hypot(
      point[0] - points[index][0],
      point[1] - points[index][1],
    ),
  );

  const totalLength = lengths.reduce((sum, length) => sum + length, 0);

  if (totalLength === 0) {
    return [points[0][0], points[0][1], 0.2];
  }

  let remaining =
    Math.max(0, Math.min(1, position)) * totalLength;

  for (let i = 0; i < lengths.length; i++) {
    const length = lengths[i];

    if (remaining <= length || i === lengths.length - 1) {
      const t = length === 0 ? 0 : remaining / length;
      const start = points[i];
      const end = points[i + 1];

      return [
        start[0] + (end[0] - start[0]) * t,
        start[1] + (end[1] - start[1]) * t,
        0.2,
      ];
    }

    remaining -= length;
  }

  const last = points[points.length - 1];
  return [last[0], last[1], 0.2];
}

function getTrackRotation(
  station: StationConfig,
  trackId: string,
  position: number,
): number {
  const track = station.tracks.find((item) => item.id === trackId);

  if (!track || track.points.length < 2) {
    return 0;
  }

  const points = track.points.map(toWorldPoint);

  const lengths = points.slice(1).map((point, index) =>
    Math.hypot(
      point[0] - points[index][0],
      point[1] - points[index][1],
    ),
  );

  const totalLength = lengths.reduce((sum, length) => sum + length, 0);

  if (totalLength === 0) {
    return 0;
  }

  let remaining =
    Math.max(0, Math.min(1, position)) * totalLength;

  for (let i = 0; i < lengths.length; i++) {
    if (remaining <= lengths[i] || i === lengths.length - 1) {
      const start = points[i];
      const end = points[i + 1];

      return Math.atan2(
        end[1] - start[1],
        end[0] - start[0],
      );
    }

    remaining -= lengths[i];
  }

  return 0;
}

function getBranchAngle(
  station: StationConfig,
  trackId: string,
  junctionPoint: Point2D,
): number {
  const track = station.tracks.find((item) => item.id === trackId);

  if (!track || track.points.length < 2) {
    return Math.PI / 4;
  }

  const junction = toWorldPoint(junctionPoint);
  const points = track.points.map(toWorldPoint);

  let nearestIndex = 0;
  let nearestDistance = Infinity;

  points.forEach((point, index) => {
    const distance = Math.hypot(
      point[0] - junction[0],
      point[1] - junction[1],
    );

    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestIndex = index;
    }
  });

  const neighborIndex =
    nearestIndex === points.length - 1
      ? nearestIndex - 1
      : nearestIndex + 1;

  const neighbor = points[neighborIndex];

  return Math.atan2(
    neighbor[1] - junction[1],
    neighbor[0] - junction[0],
  );
}

export default function RailwayMap({ station }: RailwayMapProps) {
  const initializeStation = useGameStore(
    (state) => state.initializeStation,
  );

  const signals = useGameStore((state) => state.signals);
  const trainPositions = useGameStore((state) => state.trainPositions);
  const trainTrackIds = useGameStore((state) => state.trainTrackIds);
  const trainDirections = useGameStore((state) => state.trainDirections);
  const trainVisible = useGameStore((state) => state.trainVisible);

  const toggleSignal = useGameStore((state) => state.toggleSignal);
  const selectTrain = useGameStore((state) => state.selectTrain);

  useEffect(() => {
    initializeStation(station);
  }, [station, initializeStation]);

  return (
    <group>
      {/* Railway tracks */}
      {station.tracks.map((track) => (
        <Track
          key={track.id}
          track={track}
          points={track.points.map(toWorldPoint)}
        />
      ))}

      {/* Interactive junction switches */}
      {(station.junctions ?? []).map((junction) => {
        const [x, y] = toWorldPoint(junction.junctionPoint);

        return (
          <Junction
            key={junction.id}
            junction={junction}
            position={[x, y, 0.12]}
            branchAngle={getBranchAngle(
              station,
              junction.branchTrackId,
              junction.junctionPoint,
            )}
          />
        );
      })}

      {/* Platforms */}
      {station.platforms.map((platform) => {
        const track = station.tracks.find(
          (item) => item.id === platform.trackId,
        );

        if (!track) return null;

        return (
          <Platform
            key={platform.id}
            platform={platform}
            track={track}
            toWorldPoint={toWorldPoint}
          />
        );
      })}

      {/* Signals */}
      {station.signals.map((signal) => (
        <Signal
          key={signal.id}
          signal={signal}
          position={getTrackPoint(
            station,
            signal.trackId,
            signal.position,
          )}
          state={signals[signal.id] ?? signal.initialState}
          onToggle={toggleSignal}
        />
      ))}

      {/* Trains move in their assigned directions and hide while respawning */}
      {station.trains.map((train) => {
        if (trainVisible[train.id] === false) {
          return null;
        }

        const trackId = trainTrackIds[train.id] ?? train.trackId;
        const position = trainPositions[train.id] ?? train.position;
        const direction =
          trainDirections[train.id] ?? train.direction ?? 1;

        const trackRotation = getTrackRotation(
          station,
          trackId,
          position,
        );

        // Track geometry is ordered from left to right.
        // Reverse the train's facing when travelling in the opposite direction.
        const rotation =
          trackRotation + (direction === -1 ? Math.PI : 0);

        return (
          <Train
            key={train.id}
            train={train}
            position={getTrackPoint(station, trackId, position)}
            rotation={rotation}
            onClick={selectTrain}
          />
        );
      })}
    </group>
  );
}
