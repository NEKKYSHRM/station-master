
"use client";

import { useEffect } from "react";
import {
  Pause,
  Play,
  RotateCcw,
  Signal as SignalIcon,
  Gauge,
} from "lucide-react";

import type { StationConfig } from "@/app/lib/types/railway";
import { useGameStore } from "@/app/lib/game-store";

type GameControlsProps = {
  station: StationConfig;
};

export default function GameControls({ station }: GameControlsProps) {
  const isRunning = useGameStore((state) => state.isRunning);
  const speedMultiplier = useGameStore((state) => state.speedMultiplier);
  const signals = useGameStore((state) => state.signals);

  const initializeStation = useGameStore(
    (state) => state.initializeStation,
  );
  const startGame = useGameStore((state) => state.startGame);
  const pauseGame = useGameStore((state) => state.pauseGame);
  const resetGame = useGameStore((state) => state.resetGame);
  const setSpeedMultiplier = useGameStore(
    (state) => state.setSpeedMultiplier,
  );
  const toggleSignal = useGameStore((state) => state.toggleSignal);

  useEffect(() => {
    initializeStation(station);
  }, [station, initializeStation]);

  return (
    <div className="space-y-4">
      {/* Simulation controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1422] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={isRunning ? pauseGame : startGame}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              isRunning
                ? "border border-amber-400/20 bg-amber-400/10 text-amber-300 hover:bg-amber-400/20"
                : "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
            }`}
          >
            {isRunning ? <Pause size={16} /> : <Play size={16} />}
            {isRunning ? "Pause" : "Start"}
          </button>

          <button
            type="button"
            onClick={() => resetGame(station)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <div className="ml-1 flex items-center gap-2 text-sm text-slate-400">
            <Gauge size={16} />
            <span>Speed</span>
          </div>

          {[1, 2, 3].map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => setSpeedMultiplier(speed)}
              aria-pressed={speedMultiplier === speed}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                speedMultiplier === speed
                  ? "bg-sky-400/15 text-sky-300 ring-1 ring-sky-400/30"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              {speed}×
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span
            className={`h-2 w-2 rounded-full ${
              isRunning ? "animate-pulse bg-emerald-400" : "bg-slate-500"
            }`}
          />
          {isRunning ? "Simulation running" : "Simulation paused"}
        </div>
      </div>

      {/* Signal controls */}
      <div className="rounded-2xl border border-white/10 bg-[#0D1422] p-4">
        <div className="mb-3 flex items-center gap-2">
          <SignalIcon size={17} className="text-slate-400" />
          <h3 className="text-sm font-semibold text-slate-200">
            Signal control
          </h3>
          <span className="text-xs text-slate-500">
            · Click to toggle
          </span>
        </div>

        {station.signals.length === 0 ? (
          <p className="text-sm text-slate-500">
            No signals configured for this station.
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {station.signals.map((signal) => {
              const state = signals[signal.id] ?? signal.initialState;
              const isGreen = state === "green";

              return (
                <button
                  key={signal.id}
                  type="button"
                  onClick={() => toggleSignal(signal.id)}
                  aria-label={`${signal.id}, currently ${state}. Toggle signal`}
                  aria-pressed={isGreen}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs transition hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      isGreen
                        ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.45)]"
                        : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.35)]"
                    }`}
                  />
                  <span className="text-slate-300">{signal.id}</span>
                  <span
                    className={
                      isGreen ? "text-emerald-400" : "text-red-400"
                    }
                  >
                    {state.toUpperCase()}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
