import React from "react";
import { ChevronRight } from "lucide-react";

export default function MedpassProgress({ shifts = [] }) {
  if (!shifts || shifts.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <p className="text-gray-500 text-sm">No shift data available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center mb-4">
        <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
        <span className="text-sm font-medium text-gray-700">Med Pass Progress</span>
      </div>

      <div className="space-y-5">
        {shifts.map((shift, index) => {
          const { name, total, completed, missed } = shift;
          const completedPercent = total > 0 ? (completed / total) * 100 : 0;
          const missedPercent = total > 0 ? (missed / total) * 100 : 0;
          const remainingPercent = 100 - (completedPercent + missedPercent);

          return (
            <div key={index}>
              {/* Header row */}
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{name}</span>
                <span className="text-xs text-gray-500">
                  {completed} completed • {missed} missed
                </span>
              </div>

              {/* Progress bar */}
              <div className="relative group w-full h-3 bg-gray-200 rounded-full overflow-hidden flex">
                {/* Completed section (green) */}
                <div
                  className="bg-green-400 transition-all duration-500 relative"
                  style={{ width: `${completedPercent}%` }}
                >
                  {completed > 0 && (
                    <span className="absolute hidden group-hover:block text-xs text-white bg-gray-800 px-2 py-1 rounded shadow -top-7 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10">
                      {completed} completed
                    </span>
                  )}
                </div>

                {/* Missed section (red) */}
                <div
                  className="bg-red-400 transition-all duration-500 relative"
                  style={{ width: `${missedPercent}%` }}
                >
                  {missed > 0 && (
                    <span className="absolute hidden group-hover:block text-xs text-white bg-gray-800 px-2 py-1 rounded shadow -top-7 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10">
                      {missed} missed
                    </span>
                  )}
                </div>

                {/* Remaining section (gray) */}
                <div
                  className="bg-gray-200 flex-1"
                  style={{ width: `${remainingPercent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
