import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { setRacing, addResult } from "../store/raceSlice";

const RaceTrack: React.FC = () => {
  const dispatch = useDispatch();
  const { schedule, currentRoundIndex, isRacing } = useSelector(
    (state: RootState) => state.race
  );

  const currentRound = schedule[currentRoundIndex];
  const [positions, setPositions] = useState<number[]>(new Array(10).fill(0));
  const finishOrder = useRef<string[]>([]);

  // Reset positions when the round index changes
  useEffect(() => {
    setPositions(new Array(10).fill(0));
    finishOrder.current = [];
  }, [currentRoundIndex]);

  useEffect(() => {
    let intervalIds: NodeJS.Timeout[] = [];

    if (isRacing && currentRound) {
      intervalIds = currentRound.participants.map((horse, idx) => {
        return setInterval(() => {
          setPositions((prev) => {
            const newPos = [...prev];
            if (newPos[idx] < 95) {
              // 95% is the finish line
              // Algorithm: Random movement + condition modifier
              newPos[idx] += Math.random() * 2 + horse.condition * 0.02;
            } else if (!finishOrder.current.includes(horse.name)) {
              finishOrder.current.push(horse.name);

              // When all 10 horses finish, trigger the result
              if (finishOrder.current.length === 10) {
                dispatch(
                  addResult({
                    round: currentRound.round,
                    winners: [...finishOrder.current],
                  })
                );
              }
            }
            return newPos;
          });
        }, 50); // 50ms for smooth animation
      });
    }

    return () => intervalIds.forEach(clearInterval); // Cleanup to prevent memory leaks
  }, [isRacing, currentRound, dispatch]);

  if (!currentRound)
    return <div className="p-10 text-center">Please Generate Program</div>;

  return (
    <div className="relative border-r-4 border-red-600 bg-gray-200 h-[500px] w-full p-2">
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-bold text-red-600">
        {currentRoundIndex + 1}st Lap - {currentRound.distance}m
      </div>
      {currentRound.participants.map((horse, i) => (
        <div
          key={horse.id}
          className="h-10 border-b border-dashed border-gray-400 relative flex items-center"
        >
          <div
            className="absolute transition-all duration-75 ease-linear"
            style={{ left: `${positions[i]}%`, color: horse.color }}
          >
            <span className="text-2xl">🐎</span>
          </div>
        </div>
      ))}
      <div className="absolute right-0 top-0 bottom-0 flex items-center pr-1">
        <span className="rotate-90 font-bold text-red-600">FINISH</span>
      </div>
    </div>
  );
};

export default RaceTrack;
