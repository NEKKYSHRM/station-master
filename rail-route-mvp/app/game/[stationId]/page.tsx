import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";

import { getStationById } from "@/app/lib/stations";
import GameCanvas from "@/app/components/game/GameCanvas";
import GameControls from "@/app/components/game/GameControls";

export const instant = false;

type GamePageProps = {
  params: Promise<{
    stationId: string;
  }>;
};

export default async function GamePage({ params }: GamePageProps) {
  const { stationId } = await params;
  const station = getStationById(stationId);

  if (!station) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#080D18] text-slate-100">
      {/* Top navigation */}
      <header className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-3 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          All stations
        </Link>

        <div className="text-right">
          <h1 className="font-semibold">{station.name}</h1>
          <p className="text-xs text-slate-500">Railway Simulator</p>
        </div>
      </header>

      {/* Main game area */}
      <section className="flex flex-1 flex-col gap-4 p-4 md:gap-5 md:p-6">
        {/* Station information */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-emerald-400">
              <MapPin size={16} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Selected station
              </span>
            </div>

            <h2 className="mt-1 text-2xl font-bold">{station.name}</h2>

            <p className="mt-1 text-sm text-slate-400">{station.description}</p>
          </div>

          <div className="flex gap-3 text-xs text-slate-400">
            <span className="rounded-lg border border-white/10 px-3 py-2">
              {station.tracks.length} tracks
            </span>
            <span className="rounded-lg border border-white/10 px-3 py-2">
              {station.platforms.length} platforms
            </span>
          </div>
        </div>

        {/* Canvas expands to fill the remaining height */}
        <div className="relative h-[70vh] min-h-[520px] w-full flex-none overflow-hidden rounded-2xl border border-white/10 bg-[#0D1422]">
          <GameCanvas station={station} />
        </div>

        {/* Controls remain below the canvas */}
        <div className="shrink-0">
          <GameControls station={station} />
        </div>
      </section>
    </main>
  );
}
