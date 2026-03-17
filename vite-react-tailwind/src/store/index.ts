import { configureStore } from "@reduxjs/toolkit";
import raceReducer from "./raceSlice";

export const store = configureStore({
  reducer: {
    race: raceReducer,
  },
});

// Infer types from the store itself for use in components
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
