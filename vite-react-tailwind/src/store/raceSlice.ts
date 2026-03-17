import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RaceState, RaceResult } from "../types";

const initialState: RaceState = {
  allHorses: [],
  schedule: [],
  results: [], // Sequential results for each round
  currentRoundIndex: 0, // Tracks which of the 6 rounds we are in [cite: 10]
  isRacing: false,
};

const raceSlice = createSlice({
  name: "race",
  initialState,
  reducers: {
    initializeHorses: (state) => {
      // Generate 20 horses with unique colors and condition 1-100 [cite: 16, 17, 18]
      state.allHorses = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        name: `Horse ${i + 1}`,
        condition: Math.floor(Math.random() * 100) + 1,
        color: `hsl(${(i * 137.5) % 360}, 70%, 50%)`,
      }));
    },
    generateSchedule: (state) => {
      const distances = [1200, 1400, 1600, 1800, 2000, 2200]; // [cite: 22-27]
      state.schedule = distances.map((dist, idx) => ({
        round: idx + 1,
        distance: dist,
        participants: [...state.allHorses]
          .sort(() => 0.5 - Math.random())
          .slice(0, 10), // Pick 10 random horses [cite: 20]
      }));
      state.results = []; // Clear old results
      state.currentRoundIndex = 0; // Reset to Round 1 [cite: 22]
    },
    setRacing: (state, action: PayloadAction<boolean>) => {
      state.isRacing = action.payload;
    },
    addResult: (state, action: PayloadAction<RaceResult>) => {
      state.results.push(action.payload); // Add result sequentially
      state.isRacing = false; // Stop the race

      // Advance to next round if not at the end of 6 rounds [cite: 19]
      if (state.currentRoundIndex < 5) {
        state.currentRoundIndex += 1;
      }
    },
  },
});

export const { initializeHorses, generateSchedule, setRacing, addResult } =
  raceSlice.actions;
export default raceSlice.reducer;
