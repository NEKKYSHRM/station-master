
import type { StationConfig } from "@/app/lib/types/railway";

const ashfield: StationConfig = {
  id: "ashfield",
  name: "Ashfield",
  description: "A simple station with two main lines and two platforms.",
  difficulty: "easy",
  thumbnail: "/stations/ashfield.png",

  tracks: [
    {
      id: "main-1",
      type: "main",
      points: [
        { x: 50, y: 250 },
        { x: 950, y: 250 },
      ],
      bidirectional: true,
    },
    {
      id: "platform-track-1",
      type: "platform",
      points: [
        { x: 160, y: 250 },
        { x: 205, y: 180 },
        { x: 650, y: 180 },
        { x: 780, y: 250 },
      ],
      bidirectional: true,
    },
    {
      id: "main-2",
      type: "main",
      points: [
        { x: 50, y: 350 },
        { x: 950, y: 350 },
      ],
      bidirectional: true,
    },
    {
      id: "platform-track-2",
      type: "platform",
      points: [
        { x: 225, y: 350 },
        { x: 285, y: 420 },
        { x: 650, y: 420 },
        { x: 780, y: 350 },
      ],
      bidirectional: true,
    },
  ],

  platforms: [
    {
      id: "platform-1",
      name: "Platform 1",
      trackId: "platform-track-1",
    },
    {
      id: "platform-2",
      name: "Platform 2",
      trackId: "platform-track-2",
    },
  ],

  connections: [
    {
      id: "junction-1a",
      fromTrackId: "main-1",
      toTrackId: "platform-track-1",
      junctionPoint: { x: 160, y: 250 },
    },
    {
      id: "junction-1b",
      fromTrackId: "platform-track-1",
      toTrackId: "main-1",
      junctionPoint: { x: 780, y: 250 },
    },
    {
      id: "junction-2a",
      fromTrackId: "main-2",
      toTrackId: "platform-track-2",
      junctionPoint: { x: 225, y: 350 },
    },
    {
      id: "junction-2b",
      fromTrackId: "platform-track-2",
      toTrackId: "main-2",
      junctionPoint: { x: 780, y: 350 },
    },
  ],

  junctions: [
    {
      id: "switch-1a",
      mainTrackId: "main-1",
      branchTrackId: "platform-track-1",
      junctionPoint: { x: 160, y: 250 },
      mainPosition: 110 / 900,
      branchPosition: 0,
      initialRoute: "main",
    },
    {
      id: "switch-1b",
      mainTrackId: "main-1",
      branchTrackId: "platform-track-1",
      junctionPoint: { x: 780, y: 250 },
      mainPosition: 730 / 900,
      branchPosition: 1,
      initialRoute: "main",
    },
    {
      id: "switch-2a",
      mainTrackId: "main-2",
      branchTrackId: "platform-track-2",
      junctionPoint: { x: 225, y: 350 },
      mainPosition: 175 / 900,
      branchPosition: 0,
      initialRoute: "main",
    },
    {
      id: "switch-2b",
      mainTrackId: "main-2",
      branchTrackId: "platform-track-2",
      junctionPoint: { x: 780, y: 350 },
      mainPosition: 730 / 900,
      branchPosition: 1,
      initialRoute: "main",
    },
  ],

  signals: [
    {
      id: "signal-1",
      trackId: "main-1",
      position: 0.09,
      initialState: "green",
    },
    {
      id: "signal-2",
      trackId: "main-1",
      position: 0.78,
      initialState: "red",
    },
    {
      id: "signal-3",
      trackId: "main-2",
      position: 0.23,
      initialState: "red",
    },
    {
      id: "signal-4",
      trackId: "main-2",
      position: 0.84,
      initialState: "green",
    },
  ],

  trains: [
    {
      id: "train-1",
      name: "Express 101",
      color: "#38BDF8",
      trackId: "main-1",
      position: 0.05,
      speed: 1.5,
      direction: 1,
    },
    {
      id: "train-2",
      name: "Express 202",
      color: "#F59E0B",
      trackId: "main-2",
      position: 0.95,
      speed: 1.5,
      direction: -1,
    },
  ],
};

export default ashfield;
