import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function AlertsPanel({ alerts }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
      <div className="mb-10">
        <p className="text-lg font-bold text-[#1B2B3A]">
          Morning is active from 8:00–10:00 AM
        </p>
        <p className="text-medium font-normal text-[#1B2B3A]">Next med pass: Lunch round in 2h 12m</p>
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#1B2B3A]">Alerts</h3>
        <div className="space-y-2">
          <div className="flex items-center text-base font-normal text-[#1B2B3A]">
            <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
            <span>4 missed passes</span>
            <button className="ml-2 text-blue-600 hover:text-blue-800">View</button>
          </div>
          <div className="flex items-center text-base font-normal text-[#1B2B3A]">
            <AlertCircle className="w-4 h-4 text-orange-500 mr-2" />
            <span>Medication supply is running low (4)</span>
            <button className="ml-2 text-blue-600 hover:text-blue-800">Reorder</button>
          </div>
        </div>
      </div>
    </div>
  );
}
