export interface SpaceInfo {
  id: number;
  spaceNumber: string;
  floor: string;
  size: string;
  status: string;
  statusLabel: string;
}

export const spaces: SpaceInfo[] = [
  {
    id: 1,
    spaceNumber: "F=12",
    floor: "1st floor",
    size: "500 sqft",
    status: "Active",
    statusLabel: "Active (Screen)",
  }
];
