import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function AlertsPanel({ alerts }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="mb-4">
        <p className="text-lg font-semibold text-gray-900">
          Morning is active from 8:00–10:00 AM
        </p>
        <p className="text-sm text-gray-600">Next med pass: Lunch round in 2h 12m</p>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-700 mb-2">Alerts</h3>
        <div className="space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <AlertCircle className="w-4 h-4 text-red-500 mr-2" />
            <span>4 missed passes</span>
            <button className="ml-2 text-blue-600 hover:text-blue-800">View</button>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <AlertCircle className="w-4 h-4 text-orange-500 mr-2" />
            <span>Medication supply is running low (4)</span>
            <button className="ml-2 text-blue-600 hover:text-blue-800">Reorder</button>
          </div>
        </div>
      </div>
    </div>
  );
}
