export interface Horse {
  id: number;
  name: string;
  condition: number; // 1 to 100 [cite: 18]
  color: string; // Unique color [cite: 17]
}

export interface RaceRound {
  round: number;
  distance: number; // 1200m to 2200m [cite: 22-27]
  participants: Horse[]; // 10 random horses [cite: 20]
}

export interface RaceResult {
  round: number;
  winners: string[];
}

export interface RaceState {
  allHorses: Horse[];
  schedule: RaceRound[];
  results: RaceResult[];
  currentRoundIndex: number;
  isRacing: boolean;
}
