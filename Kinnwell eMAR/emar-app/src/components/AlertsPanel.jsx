import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getCurrentShift, getNextShift, getShiftLabel } from '../utils/shiftUtils';

export default function AlertsPanel({ alerts, residents = [] }) {
  const [currentShift, setCurrentShift] = useState(getCurrentShift());
  const [nextShift, setNextShift] = useState(getNextShift());

  // Calculate missed residents count
  const missedCount = residents.filter(r => r.status === 'missed').length;

  // Update shift info every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentShift(getCurrentShift());
      setNextShift(getNextShift());
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, []);

  const currentShiftLabel = getShiftLabel(currentShift);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
      <div className="mb-10">
        <p className="text-lg font-bold text-[#1B2B3A] mb-2">
          {currentShift} is active from {currentShiftLabel}
        </p>
        <p className="text-medium font-normal text-[#1B2B3A]">
          Next med pass: {nextShift.name} round in {nextShift.timeUntil}
        </p>
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#1B2B3A] mb-2">Alerts</h3>
        <div className="space-y-2">
          {missedCount > 0 && (
            <div className="flex items-center text-base font-normal text-[#1B2B3A]">
              <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
              <span>{missedCount} missed {missedCount === 1 ? 'pass' : 'passes'}</span>
              <button className="ml-2 text-sky-600 hover:text-sky-700 underline hover:no-underline font-medium cursor-pointer">
                View
              </button>
            </div>
          )}
          <div className="flex items-center text-base font-normal text-[#1B2B3A]">
            <AlertCircle className="w-4 h-4 text-amber-500 mr-2" />
            <span>Medication supply is running low (4)</span>
            <button className="ml-2 text-sky-600 hover:text-sky-700 underline hover:no-underline font-medium cursor-pointer">
              Reorder
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}