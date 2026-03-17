import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { describe, it, expect } from "vitest";
import Results from "./result";
import raceReducer from "../store/raceSlice";

const mockSchedule = [
  { distance: 1200, participants: [] },
  { distance: 1400, participants: [] },
  { distance: 1600, participants: [] },
];

const mockResults = [
  {
    round: 1,
    winners: ["Thunder", "Lightning", "Storm"],
  },
  {
    round: 2,
    winners: ["Wind", "Fire", "Ice"],
  },
];

const createTestStore = (preloadedState = {}) => {
  return configureStore({
    reducer: { race: raceReducer },
    preloadedState: {
      race: {
        allHorses: [],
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

describe("Results Component", () => {
  it("renders Results header", () => {
    const store = createTestStore({ schedule: mockSchedule, results: [] });
    renderWithProvider(<Results />, store);
    expect(screen.getByText("Results")).toBeInTheDocument();
  });

  it("renders empty state when no results exist", () => {
    const store = createTestStore({ schedule: mockSchedule, results: [] });
    renderWithProvider(<Results />, store);
    expect(screen.getByText("Results")).toBeInTheDocument();
    expect(screen.queryByText(/Round/)).not.toBeInTheDocument();
  });

  it("renders results when races are completed", () => {
    const store = createTestStore({ schedule: mockSchedule, results: mockResults });
    renderWithProvider(<Results />, store);
    expect(screen.getByText(/Round 1 - 1200m/)).toBeInTheDocument();
    expect(screen.getByText(/Round 2 - 1400m/)).toBeInTheDocument();
  });

  it("displays winner names in correct order", () => {
    const store = createTestStore({ schedule: mockSchedule, results: mockResults });
    renderWithProvider(<Results />, store);
    expect(screen.getByText(/1. Thunder/)).toBeInTheDocument();
    expect(screen.getByText(/2. Lightning/)).toBeInTheDocument();
    expect(screen.getByText(/3. Storm/)).toBeInTheDocument();
  });

  it("displays multiple round results", () => {
    const store = createTestStore({ schedule: mockSchedule, results: mockResults });
    renderWithProvider(<Results />, store);
    expect(screen.getByText(/1. Wind/)).toBeInTheDocument();
    expect(screen.getByText(/2. Fire/)).toBeInTheDocument();
    expect(screen.getByText(/3. Ice/)).toBeInTheDocument();
  });

  it("renders correct distance for each round", () => {
    const store = createTestStore({ schedule: mockSchedule, results: mockResults });
    renderWithProvider(<Results />, store);
    expect(screen.getByText(/1200m/)).toBeInTheDocument();
    expect(screen.getByText(/1400m/)).toBeInTheDocument();
  });
});

describe("Results Component Styling", () => {
  it("has correct container classes", () => {
    const store = createTestStore({ schedule: mockSchedule, results: [] });
    const { container } = renderWithProvider(<Results />, store);
    const resultsContainer = container.firstChild;
    expect(resultsContainer).toHaveClass("bg-green-100");
    expect(resultsContainer).toHaveClass("rounded");
    expect(resultsContainer).toHaveClass("shadow");
  });

  it("has styled header", () => {
    const store = createTestStore({ schedule: mockSchedule, results: [] });
    renderWithProvider(<Results />, store);
    const header = screen.getByText("Results");
    expect(header).toHaveClass("bg-green-400");
    expect(header).toHaveClass("text-white");
    expect(header).toHaveClass("font-bold");
  });
});
