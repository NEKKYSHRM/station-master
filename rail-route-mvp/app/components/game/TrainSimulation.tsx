
"use client";

import { useFrame } from "@react-three/fiber";

import type {
  JunctionConfig,
  StationConfig,
  TrainDirection,
} from "@/app/lib/types/railway";
import { useGameStore } from "@/app/lib/game-store";

type TrainSimulationProps = {
  station: StationConfig;
};

const SIGNAL_STOP_DISTANCE = 0.025;
const JUNCTION_TOLERANCE = 0.0001;
const MOVEMENT_FACTOR = 0.08;
const RESPAWN_DELAY = 2;

function isAtPosition(a: number, b: number): boolean {
  return Math.abs(a - b) <= JUNCTION_TOLERANCE;
}

function getJunctionsForTrack(
  station: StationConfig,
  trackId: string,
): JunctionConfig[] {
  return (station.junctions ?? []).filter(
    (junction) =>
      junction.mainTrackId === trackId ||
      junction.branchTrackId === trackId,
  );
}

function isAhead(
  position: number,
  currentPosition: number,
  direction: TrainDirection,
): boolean {
  return direction === 1
    ? position > currentPosition + JUNCTION_TOLERANCE
    : position < currentPosition - JUNCTION_TOLERANCE;
}

function isCrossed(
  position: number,
  currentPosition: number,
  nextPosition: number,
  direction: TrainDirection,
): boolean {
  return direction === 1
    ? position > currentPosition + JUNCTION_TOLERANCE &&
        position <= nextPosition + JUNCTION_TOLERANCE
    : position < currentPosition - JUNCTION_TOLERANCE &&
        position >= nextPosition - JUNCTION_TOLERANCE;
}

export default function TrainSimulation({
  station,
}: TrainSimulationProps) {
  useFrame((_, delta) => {
    const store = useGameStore.getState();

    const elapsed = Math.min(delta, 0.05);

    // Handle respawning even while the game is paused.
    for (const train of station.trains) {
      if (store.trainVisible[train.id] !== false) continue;

      const remaining =
        store.trainRespawnTimers[train.id] ?? RESPAWN_DELAY;

      const nextRemaining = Math.max(0, remaining - elapsed);

      store.setTrainRespawnTimer(train.id, nextRemaining);

      if (nextRemaining === 0) {
        const direction = train.direction ?? 1;

        store.setTrainTrack(train.id, train.trackId);
        store.setTrainDirection(train.id, direction);
        store.setTrainPosition(
          train.id,
          direction === 1 ? 0 : 1,
        );
        store.setTrainVisible(train.id, true);
      }
    }

    if (!store.isRunning) return;

    const multiplier = store.speedMultiplier;

    for (const train of station.trains) {
      if (store.trainVisible[train.id] === false) continue;

      let currentTrackId =
        store.trainTrackIds[train.id] ?? train.trackId;

      let currentPosition =
        store.trainPositions[train.id] ?? train.position;

      const direction: TrainDirection =
        store.trainDirections[train.id] ??
        train.direction ??
        1;

      const movement =
        Math.max(0, train.speed) *
        MOVEMENT_FACTOR *
        multiplier *
        elapsed;

      if (movement <= 0) continue;

      let nextPosition = Math.max(
        0,
        Math.min(1, currentPosition + movement * direction),
      );

      // Stop before the nearest red signal in the direction of travel.
      const redSignalsAhead = station.signals
        .filter(
          (signal) =>
            signal.trackId === currentTrackId &&
            (store.signals[signal.id] ?? signal.initialState) ===
              "red" &&
            isAhead(signal.position, currentPosition, direction),
        )
        .sort((a, b) =>
          direction === 1
            ? a.position - b.position
            : b.position - a.position,
        );

      const redSignalAhead = redSignalsAhead[0];

      if (redSignalAhead) {
        const stopPosition =
          redSignalAhead.position -
          direction * SIGNAL_STOP_DISTANCE;

        if (direction === 1) {
          nextPosition = Math.min(nextPosition, stopPosition);
        } else {
          nextPosition = Math.max(nextPosition, stopPosition);
        }
      }

      const junctions = getJunctionsForTrack(
        station,
        currentTrackId,
      );

      // Find the nearest junction crossed during this frame.
      const crossedJunctions = junctions
        .filter((junction) => {
          const junctionPosition =
            junction.mainTrackId === currentTrackId
              ? junction.mainPosition
              : junction.branchPosition;

          return isCrossed(
            junctionPosition,
            currentPosition,
            nextPosition,
            direction,
          );
        })
        .sort((a, b) =>
          direction === 1
            ? (a.mainTrackId === currentTrackId
                ? a.mainPosition
                : a.branchPosition) -
              (b.mainTrackId === currentTrackId
                ? b.mainPosition
                : b.branchPosition)
            : (b.mainTrackId === currentTrackId
                ? b.mainPosition
                : b.branchPosition) -
              (a.mainTrackId === currentTrackId
                ? a.mainPosition
                : a.branchPosition),
        );

      const crossedJunction = crossedJunctions[0];

      if (crossedJunction) {
        const isMainTrack =
          crossedJunction.mainTrackId === currentTrackId;

        const route =
          store.junctionRoutes[crossedJunction.id] ??
          crossedJunction.initialRoute;

        const junctionPosition = isMainTrack
          ? crossedJunction.mainPosition
          : crossedJunction.branchPosition;

        if (route === "branch") {
          const nextTrackId = isMainTrack
            ? crossedJunction.branchTrackId
            : crossedJunction.mainTrackId;

          const nextTrackPosition = isMainTrack
            ? crossedJunction.branchPosition
            : crossedJunction.mainPosition;

          store.setTrainPosition(train.id, junctionPosition);
          store.setTrainTrack(train.id, nextTrackId);
          store.setTrainPosition(train.id, nextTrackPosition);
          continue;
        }

        // A train on a platform cannot pass through a closed switch.
        if (!isMainTrack) {
          store.setTrainPosition(
            train.id,
            junctionPosition - direction * JUNCTION_TOLERANCE,
          );
          continue;
        }

        // The main route is selected, so continue on the main track.
      }

      // Keep a train on its current track until it reaches an endpoint.
      // Main-line endpoints trigger the disappear/respawn cycle.
      const atEndpoint =
        direction === 1
          ? nextPosition >= 1
          : nextPosition <= 0;

      if (atEndpoint) {
        if (
          currentTrackId === "main-1" ||
          currentTrackId === "main-2"
        ) {
          store.setTrainPosition(
            train.id,
            direction === 1 ? 1 : 0,
          );
          store.setTrainVisible(train.id, false);
          store.setTrainRespawnTimer(train.id, RESPAWN_DELAY);
          continue;
        }

        // A platform-end train stays just inside the track if its
        // exit switch is not available.
        nextPosition =
          direction === 1
            ? 1 - JUNCTION_TOLERANCE
            : JUNCTION_TOLERANCE;
      }

      if (nextPosition !== currentPosition) {
        store.setTrainPosition(train.id, nextPosition);
      }
    }
  });

  return null;
}
