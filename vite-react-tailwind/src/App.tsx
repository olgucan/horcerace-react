import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "./store";
import {
  initializeHorses,
  generateSchedule,
  setRacing,
} from "./store/raceSlice";
import RaceTrack from "./components/raceTrack";
import Results from "./components/result";

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { allHorses, schedule, isRacing, currentRoundIndex } = useSelector(
    (state: RootState) => state.race
  );

  // Initialize the 20 horses on mount [cite: 6, 16]
  useEffect(() => {
    dispatch(initializeHorses());
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-300 p-4 font-sans text-gray-800">
      {/* Header Section [cite: 41, 75, 76] */}
      <header className="bg-rose-400 p-4 flex justify-between items-center rounded-t-lg border-b-2 border-rose-500 shadow-md">
        <h1 className="text-white font-extrabold text-xl tracking-tight">
          HORSE RACING
        </h1>
        <div className="flex gap-3">
          <button
            onClick={() => dispatch(generateSchedule())}
            className="bg-gray-100 hover:bg-white px-4 py-2 rounded font-bold text-xs transition-colors shadow"
          >
            GENERATE PROGRAM
          </button>
          <button
            onClick={() => dispatch(setRacing(true))}
            disabled={isRacing || !schedule.length || currentRoundIndex === -1}
            className="bg-gray-100 hover:bg-white px-4 py-2 rounded font-bold text-xs transition-colors shadow disabled:opacity-50"
          >
            START / PAUSE
          </button>
        </div>
      </header>

      {/* Main Grid Layout  */}
      <div className="grid grid-cols-12 gap-4 mt-4 h-[calc(100vh-120px)]">
        {/* Left: Horse List [cite: 42] */}
        <aside className="col-span-3 bg-amber-50 rounded shadow border border-amber-200 flex flex-col overflow-hidden">
          <h2 className="bg-amber-300 p-2 font-bold text-sm border-b border-amber-400">
            Horse List (1-20)
          </h2>
          <div className="overflow-y-auto flex-1">
            <table className="w-full text-[11px]">
              <thead className="sticky top-0 bg-amber-50">
                <tr className="text-left border-b border-amber-200">
                  <th className="p-2">Name</th>
                  <th className="p-2">Cond.</th>
                  <th className="p-2">Color</th>
                </tr>
              </thead>
              <tbody>
                {allHorses.map((horse) => (
                  <tr
                    key={horse.id}
                    className="border-b border-amber-100 hover:bg-amber-100/50"
                  >
                    <td className="p-2 font-medium">{horse.name}</td>
                    <td className="p-2">{horse.condition}</td>
                    <td className="p-2">
                      <div
                        className="w-4 h-4 rounded shadow-sm"
                        style={{ backgroundColor: horse.color }}
                      ></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </aside>

        {/* Center: Race Track [cite: 13, 28] */}
        <main className="col-span-6 bg-white rounded shadow p-4 border border-gray-200 relative overflow-hidden">
          <RaceTrack />
        </main>

        {/* Right: Program & Results [cite: 12, 77, 78] */}
        <section className="col-span-3 flex flex-col gap-4 overflow-hidden">
          {/* Schedule/Program Panel [cite: 9, 10] */}
          <div className="flex-1 bg-blue-50 rounded shadow border border-blue-200 flex flex-col overflow-hidden">
            <h2 className="bg-blue-500 text-white p-2 font-bold text-sm text-center">
              Program
            </h2>
            <div className="overflow-y-auto p-2">
              {schedule.map((round) => (
                <div key={round.round} className="mb-4">
                  <div className="bg-orange-400 text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase">
                    {round.round}st Lap - {round.distance}m [cite: 21]
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {round.participants.map((h, i) => (
                      <div key={h.id} className="text-[10px] flex gap-2">
                        <span className="w-4">{i + 1}</span>
                        <span>{h.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Results Panel [cite: 12] */}
          <div className="flex-1 overflow-hidden">
            <Results />
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
