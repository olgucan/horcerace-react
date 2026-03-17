import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store";

const Results: React.FC = () => {
  const { results, schedule } = useSelector((state: RootState) => state.race);

  return (
    <div className="bg-green-100 h-full overflow-y-auto rounded shadow border-2 border-green-200">
      <h2 className="bg-green-400 text-white font-bold p-2 text-center">
        Results
      </h2>
      <div className="p-2 space-y-4">
        {results.map((res, index) => (
          <div key={index} className="border-b border-green-300 pb-2">
            <p className="bg-green-200 text-[10px] font-bold p-1 mb-1">
              Round {res.round} - {schedule[res.round - 1]?.distance}m
            </p>
            {res.winners.map((name, i) => (
              <div key={i} className="text-[10px] flex justify-between">
                <span>
                  {i + 1}. {name}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Results;
