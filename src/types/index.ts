export interface FetaMovementRecord {
  id: string;
  date: string; // ISO 8601 format (YYYY-MM-DD)
  time: string; // HH:mm format (when recording started)
  durationMinutes: number; // Time taken to count 10 kicks
  durationSeconds: number; // Additional seconds
  kickCount: number; // Number of kicks recorded
  timestamp: number; // Unix timestamp for sorting
}

export interface CounterState {
  kickCount: number;
  elapsedSeconds: number;
  isRunning: boolean;
  startTime: number | null;
}
