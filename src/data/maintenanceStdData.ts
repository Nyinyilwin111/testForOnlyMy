import type { Status } from "../types/MaintenanceStdType";

export const statuses: Status[] = [
  { 
    label: "Reading Request", 
    color: "#f39c12", 
    requests: [
      { number: "REQ-001", description: "Fix AC", date: "2025-10-25" },
      { number: "REQ-002", description: "Leaky faucet", date: "2025-10-26" }
    ]
  },
  { 
    label: "For Progress", 
    color: "#3498db", 
    requests: [
      { number: "REQ-003", description: "Repair door lock", date: "2025-10-24" }
    ]
  },
  { 
    label: "Resolved", 
    color: "#2ecc71", 
    requests: [
      { number: "REQ-004", description: "Clean gutters", date: "2025-10-23" }
    ]
  },
];
