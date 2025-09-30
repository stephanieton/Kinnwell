import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function MedpassProgress() {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center mb-4">
        <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
        <span className="text-sm font-medium text-gray-700">Med Pass Progress</span>
        <ChevronRight className="w-4 h-4 text-gray-400 mx-2" />
        <span className="text-sm text-gray-500">Full Day</span>
      </div>

      <div className="space-y-4">
        {['Lunch', 'Morning', 'Evening', 'Bedtime'].map((period, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">{period}</span>
            <div className="flex items-center space-x-4">
              <div className="w-48 bg-gray-200 rounded-full h-2">
                {i === 0 && (
                  <div
                    className="bg-gradient-to-r from-green-400 to-red-400 h-2 rounded-full"
                    style={{ width: '16.7%' }}
                  ></div>
                )}
              </div>
              <span className="text-xs text-gray-500">
                {i === 0 ? '1 of 6 complete' : 'Not started'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
