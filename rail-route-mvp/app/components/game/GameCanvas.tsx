
"use client";

import { Canvas } from "@react-three/fiber";
import { OrthographicCamera, OrbitControls } from "@react-three/drei";

import type { StationConfig } from "@/app/lib/types/railway";
import RailwayMap from "@/app/components/game/RailwayMap";
import TrainSimulation from "@/app/components/game/TrainSimulation";

type GameCanvasProps = {
  station: StationConfig;
};

function SceneBackground() {
  return (
    <>
      <color attach="background" args={["#0D1422"]} />

      {/* Flat grid behind the railway */}
      <gridHelper
        args={[30, 60, "#263449", "#192538"]}
        position={[0, 0, -0.3]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      <ambientLight intensity={1.5} />

      <directionalLight
        position={[5, 10, 8]}
        intensity={1.2}
      />
    </>
  );
}

export default function GameCanvas({ station }: GameCanvasProps) {
  return (
    <div className="h-full min-h-[480px] w-full overflow-hidden rounded-2xl">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true }}
      >
        <OrthographicCamera
          makeDefault
          position={[0, 0, 12]}
          zoom={100}
          near={0.1}
          far={100}
        />

        <SceneBackground />

        <TrainSimulation station={station} />

        <RailwayMap station={station} />

        <OrbitControls
          enableRotate={false}
          enablePan
          enableZoom
          minZoom={50}
          maxZoom={180}
          target={[0, 0, 0]}
        />
      </Canvas>
    </div>
  );
}
