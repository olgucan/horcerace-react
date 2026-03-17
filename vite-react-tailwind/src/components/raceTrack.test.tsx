import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, it, expect } from "vitest";
import RaceTrack from "./raceTrack";
import raceReducer from "../store/raceSlice";

const mockHorses = [
  { id: "1", name: "Thunder", color: "#FF0000", condition: 80 },
  { id: "2", name: "Lightning", color: "#00FF00", condition: 75 },
  { id: "3", name: "Storm", color: "#0000FF", condition: 90 },
  { id: "4", name: "Wind", color: "#FFFF00", condition: 85 },
  { id: "5", name: "Fire", color: "#FF00FF", condition: 70 },
  { id: "6", name: "Ice", color: "#00FFFF", condition: 65 },
  { id: "7", name: "Earth", color: "#FFA500", condition: 88 },
  { id: "8", name: "Water", color: "#800080", condition: 72 },
  { id: "9", name: "Shadow", color: "#008000", condition: 78 },
  { id: "10", name: "Light", color: "#000080", condition: 82 },
];

const mockSchedule = [
  {
    distance: 1200,
    participants: mockHorses,
  },
];

const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: { race: raceReducer },
    preloadedState: {
      race: {
        allHorses: mockHorses,
        schedule: [],
        isRacing: false,
        currentRoundIndex: 0,
        results: [],
        ...preloadedState,
      },
    },
  });
};

const renderWithProvider = (component: React.ReactElement, store = createTestStore()) => {
  return render(<Provider store={store}>{component}</Provider>);
};

describe("RaceTrack Component", () => {
  it("renders 'Please Generate Program' when no schedule exists", () => {
    const store = createTestStore({ schedule: [] });
    renderWithProvider(<RaceTrack />, store);
    expect(screen.getByText("Please Generate Program")).toBeInTheDocument();
  });

  it("renders race track when schedule exists", () => {
    const store = createTestStore({ schedule: mockSchedule });
    renderWithProvider(<RaceTrack />, store);
    expect(screen.getByText(/1st Lap/)).toBeInTheDocument();
    expect(screen.getByText(/1200m/)).toBeInTheDocument();
  });

  it("renders FINISH label", () => {
    const store = createTestStore({ schedule: mockSchedule });
    renderWithProvider(<RaceTrack />, store);
    expect(screen.getByText("FINISH")).toBeInTheDocument();
  });

  it("renders horse emojis for each participant", () => {
    const store = createTestStore({ schedule: mockSchedule });
    renderWithProvider(<RaceTrack />, store);
    const horses = screen.getAllByText("🐎");
    expect(horses).toHaveLength(10);
  });

  it("displays correct round information", () => {
    const store = createTestStore({
      schedule: mockSchedule,
      currentRoundIndex: 0,
    });
    renderWithProvider(<RaceTrack />, store);
    expect(screen.getByText(/1st Lap - 1200m/)).toBeInTheDocument();
  });
});

describe("RaceTrack Racing State", () => {
  it("initializes with horses at starting position", () => {
    const store = createTestStore({ schedule: mockSchedule, isRacing: false });
    renderWithProvider(<RaceTrack />, store);
    const horses = screen.getAllByText("🐎");
    horses.forEach((horse) => {
      const parent = horse.parentElement;
      expect(parent).toHaveStyle({ left: "0%" });
    });
  });
});
