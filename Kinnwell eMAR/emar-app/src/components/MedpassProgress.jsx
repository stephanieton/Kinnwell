import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

export default function MedpassProgress({ shifts = [] }) {
  const [hoveredSection, setHoveredSection] = useState(null);

  if (!shifts || shifts.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <p className="text-gray-500 text-sm">No shift data available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
      <div className="flex items-center mb-4">
        <span className="text-lg font-bold text-[#1B2B3A]">Med Pass Progress</span>
      </div>

      <div className="space-y-5">
        {shifts.map((shift, index) => {
          const { name, total, completed, missed } = shift;
          const completedPercent = total > 0 ? (completed / total) * 100 : 0;
          const missedPercent = total > 0 ? (missed / total) * 100 : 0;
          const remainingPercent = 100 - (completedPercent + missedPercent);
          const isStarted = completed > 0 || missed > 0;

          return (
            <div key={index} className="relative">
              {/* Header row */}
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{name}</span>
                <span className="text-xs text-gray-500">
                  {isStarted 
                    ? `${completed} completed${missed > 0 ? ` • ${missed} missed` : ''} out of ${total}`
                    : `0 of ${total} started`
                  }
                </span>
              </div>

              {/* Tooltip that appears above the bar */}
              {hoveredSection?.shift === index && (
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-2 rounded shadow-lg z-50 whitespace-nowrap">
                  {hoveredSection.text}
                </div>
              )}

              {/* Progress bar */}
              <div className="relative w-full h-3 bg-gray-200 rounded-full overflow-visible flex cursor-pointer">
                {/* Completed section (green) */}
                {completedPercent > 0 && (
                  <div
                    className="bg-green-400 hover:bg-green-500 transition-all duration-200"
                    style={{ width: `${completedPercent}%` }}
                    onMouseEnter={() => setHoveredSection({ shift: index, text: `${completed} completed` })}
                    onMouseLeave={() => setHoveredSection(null)}
                  />
                )}

                {/* Missed section (red) */}
                {missedPercent > 0 && (
                  <div
                    className="bg-red-400 hover:bg-red-500 transition-all duration-200"
                    style={{ width: `${missedPercent}%` }}
                    onMouseEnter={() => setHoveredSection({ shift: index, text: `${missed} missed` })}
                    onMouseLeave={() => setHoveredSection(null)}
                  />
                )}

                {/* Remaining section (gray) */}
                {remainingPercent > 0 && (
                  <div
                    className="bg-gray-200 hover:bg-gray-300 flex-1 transition-all duration-200"
                    style={{ width: `${remainingPercent}%` }}
                    onMouseEnter={() => setHoveredSection({ shift: index, text: `${total - completed - missed} remaining` })}
                    onMouseLeave={() => setHoveredSection(null)}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}