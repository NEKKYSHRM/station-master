
import Link from "next/link";
import { ArrowRight, Map, TrainFront, TrafficCone } from "lucide-react";

import { getAllStations } from "@/app/lib/stations";

export default function page() {
  const stations = getAllStations();

  return (
    <main className="min-h-screen bg-[#080D18] text-slate-100">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-slate-950">
              <TrainFront size={23} />
            </div>

            <div>
              <p className="font-bold tracking-wide">RAIL NETWORK</p>
              <p className="text-xs text-slate-400">Railway management simulator</p>
            </div>
          </Link>

          <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400">
            EARLY ACCESS
          </span>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">
            Plan. Signal. Dispatch.
          </p>

          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
            Every train has
            <span className="block text-slate-400">a route to follow.</span>
          </h1>

          <p className="mt-6 max-w-xl leading-7 text-slate-400">
            Manage railway traffic, control signals, and guide trains
            safely through a growing network of stations.
          </p>

          <a
            href="#stations"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Explore stations
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <Map className="mb-4 text-emerald-400" size={23} />
            <h2 className="font-semibold">Railway networks</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Explore stations with different track layouts.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <TrafficCone className="mb-4 text-emerald-400" size={23} />
            <h2 className="font-semibold">Signal control</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Switch signals between red and green.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <TrainFront className="mb-4 text-emerald-400" size={23} />
            <h2 className="font-semibold">Train dispatching</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Guide trains across connected tracks.
            </p>
          </div>
        </div>
      </section>

      <section
        id="stations"
        className="mx-auto max-w-7xl scroll-mt-8 px-6 pb-20"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-emerald-400">YOUR NETWORK</p>
            <h2 className="mt-2 text-2xl font-bold md:text-3xl">
              Choose a station
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Select a railway layout to begin.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {stations.length} {stations.length === 1 ? "station" : "stations"}
          </span>
        </div>

        {stations.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stations.map((station) => (
              <article
                key={station.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0D1422] transition hover:border-emerald-400/40"
              >
                <div className="relative flex h-44 items-center justify-center overflow-hidden bg-[#101B2A]">
                  <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(148,163,184,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.15)_1px,transparent_1px)] [background-size:24px_24px]" />

                  <TrainFront
                    size={42}
                    strokeWidth={1.2}
                    className="relative text-slate-400 transition group-hover:text-emerald-400"
                  />

                  <span className="absolute left-4 top-4 rounded-md border border-white/10 bg-[#080D18]/80 px-2.5 py-1 text-xs text-slate-300">
                    {station.difficulty.toUpperCase()}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold">{station.name}</h3>

                  <p className="mt-2 min-h-10 text-sm leading-5 text-slate-400">
                    {station.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-slate-500">
                      {station.tracks.length} tracks ·{" "}
                      {station.platforms.length} platforms
                    </span>

                    <Link
                      href={`/game/${station.id}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                    >
                      Play
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-white/10 p-8 text-center text-slate-400">
            No stations available yet.
          </p>
        )}
      </section>

      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-slate-500">
        Rail Network Simulator · Early development
      </footer>
    </main>
  );
}
