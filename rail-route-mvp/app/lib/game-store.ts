
import { create } from "zustand";

import type {
  JunctionRoute,
  SignalState,
  StationConfig,
  TrainDirection,
} from "@/app/lib/types/railway";

type GameStore = {
  signals: Record<string, SignalState>;
  junctionRoutes: Record<string, JunctionRoute>;
  trainPositions: Record<string, number>;
  trainTrackIds: Record<string, string>;
  trainDirections: Record<string, TrainDirection>;
  trainVisible: Record<string, boolean>;
  trainRespawnTimers: Record<string, number>;
  isRunning: boolean;
  speedMultiplier: number;
  selectedTrainId: string | null;
  initializedStationId: string | null;

  initializeStation: (station: StationConfig) => void;
  toggleSignal: (signalId: string) => void;
  setSignal: (signalId: string, state: SignalState) => void;
  toggleJunction: (junctionId: string) => void;
  setJunctionRoute: (junctionId: string, route: JunctionRoute) => void;
  setTrainPosition: (trainId: string, position: number) => void;
  setTrainTrack: (trainId: string, trackId: string) => void;
  setTrainDirection: (trainId: string, direction: TrainDirection) => void;
  setTrainVisible: (trainId: string, visible: boolean) => void;
  setTrainRespawnTimer: (trainId: string, seconds: number) => void;
  selectTrain: (trainId: string | null) => void;
  startGame: () => void;
  pauseGame: () => void;
  toggleGame: () => void;
  setSpeedMultiplier: (speed: number) => void;
  resetGame: (station: StationConfig) => void;
};

function createInitialTrainState(station: StationConfig) {
  return {
    trainPositions: Object.fromEntries(
      station.trains.map((train) => [train.id, train.position]),
    ),
    trainTrackIds: Object.fromEntries(
      station.trains.map((train) => [train.id, train.trackId]),
    ),
    trainDirections: Object.fromEntries(
      station.trains.map((train) => [train.id, train.direction ?? 1]),
    ),
    trainVisible: Object.fromEntries(
      station.trains.map((train) => [train.id, true]),
    ),
    trainRespawnTimers: Object.fromEntries(
      station.trains.map((train) => [train.id, 0]),
    ),
  };
}

function createInitialSignalState(station: StationConfig) {
  return Object.fromEntries(
    station.signals.map((signal) => [signal.id, signal.initialState]),
  );
}

function createInitialJunctionState(station: StationConfig) {
  return Object.fromEntries(
    (station.junctions ?? []).map((junction) => [
      junction.id,
      junction.initialRoute,
    ]),
  );
}

export const useGameStore = create<GameStore>((set) => ({
  signals: {},
  junctionRoutes: {},
  trainPositions: {},
  trainTrackIds: {},
  trainDirections: {},
  trainVisible: {},
  trainRespawnTimers: {},
  isRunning: false,
  speedMultiplier: 1,
  selectedTrainId: null,
  initializedStationId: null,

  initializeStation: (station) =>
    set((state) => {
      if (state.initializedStationId === station.id) {
        return state;
      }

      return {
        signals: createInitialSignalState(station),
        junctionRoutes: createInitialJunctionState(station),
        ...createInitialTrainState(station),
        isRunning: false,
        speedMultiplier: 1,
        selectedTrainId: null,
        initializedStationId: station.id,
      };
    }),

  toggleSignal: (signalId) =>
    set((state) => {
      const currentState = state.signals[signalId];

      if (!currentState) return state;

      return {
        signals: {
          ...state.signals,
          [signalId]: currentState === "red" ? "green" : "red",
        },
      };
    }),

  setSignal: (signalId, signalState) =>
    set((state) => {
      if (!(signalId in state.signals)) return state;

      return {
        signals: {
          ...state.signals,
          [signalId]: signalState,
        },
      };
    }),

  toggleJunction: (junctionId) =>
    set((state) => {
      const currentRoute = state.junctionRoutes[junctionId];

      if (!currentRoute) return state;

      return {
        junctionRoutes: {
          ...state.junctionRoutes,
          [junctionId]: currentRoute === "main" ? "branch" : "main",
        },
      };
    }),

  setJunctionRoute: (junctionId, route) =>
    set((state) => {
      if (!(junctionId in state.junctionRoutes)) return state;

      return {
        junctionRoutes: {
          ...state.junctionRoutes,
          [junctionId]: route,
        },
      };
    }),

  setTrainPosition: (trainId, position) =>
    set((state) => {
      if (!(trainId in state.trainPositions)) return state;

      return {
        trainPositions: {
          ...state.trainPositions,
          [trainId]: Math.max(0, Math.min(1, position)),
        },
      };
    }),

  setTrainTrack: (trainId, trackId) =>
    set((state) => {
      if (!(trainId in state.trainTrackIds)) return state;

      return {
        trainTrackIds: {
          ...state.trainTrackIds,
          [trainId]: trackId,
        },
      };
    }),

  setTrainDirection: (trainId, direction) =>
    set((state) => {
      if (!(trainId in state.trainDirections)) return state;

      return {
        trainDirections: {
          ...state.trainDirections,
          [trainId]: direction,
        },
      };
    }),

  setTrainVisible: (trainId, visible) =>
    set((state) => {
      if (!(trainId in state.trainVisible)) return state;

      return {
        trainVisible: {
          ...state.trainVisible,
          [trainId]: visible,
        },
        ...(visible ? {} : {
          selectedTrainId:
            state.selectedTrainId === trainId
              ? null
              : state.selectedTrainId,
        }),
      };
    }),

  setTrainRespawnTimer: (trainId, seconds) =>
    set((state) => {
      if (!(trainId in state.trainRespawnTimers)) return state;

      return {
        trainRespawnTimers: {
          ...state.trainRespawnTimers,
          [trainId]: Math.max(0, seconds),
        },
      };
    }),

  selectTrain: (trainId) => set({ selectedTrainId: trainId }),

  startGame: () => set({ isRunning: true }),

  pauseGame: () => set({ isRunning: false }),

  toggleGame: () =>
    set((state) => ({ isRunning: !state.isRunning })),

  setSpeedMultiplier: (speed) =>
    set({ speedMultiplier: Math.max(1, Math.min(3, speed)) }),

  resetGame: (station) =>
    set({
      signals: createInitialSignalState(station),
      junctionRoutes: createInitialJunctionState(station),
      ...createInitialTrainState(station),
      isRunning: false,
      speedMultiplier: 1,
      selectedTrainId: null,
      initializedStationId: station.id,
    }),
}));
