
import type { StationConfig } from "@/app/lib/types/railway";

import ashfield from "@/app/lib/stations/ashfield";

const stations: StationConfig[] = [
  ashfield,
];

export function getAllStations(): StationConfig[] {
  return stations;
}

export function getStationById(
  stationId: string
): StationConfig | undefined {
  return stations.find((station) => station.id === stationId);
}

export default stations;
