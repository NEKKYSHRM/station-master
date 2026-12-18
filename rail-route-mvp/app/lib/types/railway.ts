
export type Point2D = {
  x: number;
  y: number;
};

export type TrackType = "main" | "platform" | "connector";

export type SignalState = "red" | "green";

export type JunctionRoute = "main" | "branch";

export type TrainDirection = 1 | -1;

export type TrackConfig = {
  id: string;
  type: TrackType;
  points: Point2D[];
  bidirectional: boolean;
};

export type PlatformConfig = {
  id: string;
  name: string;
  trackId: string;
};

export type TrackConnection = {
  id: string;
  fromTrackId: string;
  toTrackId: string;
  junctionPoint: Point2D;
};

export type JunctionConfig = {
  id: string;
  mainTrackId: string;
  branchTrackId: string;
  junctionPoint: Point2D;
  mainPosition: number;
  branchPosition: number;
  initialRoute: JunctionRoute;
};

export type SignalConfig = {
  id: string;
  trackId: string;
  position: number;
  initialState: SignalState;
};

export type TrainConfig = {
  id: string;
  name: string;
  color: string;
  trackId: string;
  position: number;
  speed: number;
  direction?: TrainDirection;
};

export type StationConfig = {
  id: string;
  name: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  thumbnail: string;
  tracks: TrackConfig[];
  platforms: PlatformConfig[];
  connections: TrackConnection[];
  junctions?: JunctionConfig[];
  signals: SignalConfig[];
  trains: TrainConfig[];
};
