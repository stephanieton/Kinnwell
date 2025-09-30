import React, { useState } from 'react';
import { Pill } from 'lucide-react';

export default function MedicationTabs({ scheduledMedications, prnMedications }) {
  const [activeTab, setActiveTab] = useState('scheduled');
  const meds = activeTab === 'scheduled' ? scheduledMedications : prnMedications;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
          <Pill className="w-5 h-5 text-white" />
        </div>
        <span className="text-sm text-gray-600">Back to Medpass</span>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
        <button
          onClick={() => setActiveTab('scheduled')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'scheduled'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Scheduled
        </button>
        <button
          onClick={() => setActiveTab('prn')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'prn'
              ? 'bg-white text-blue-700 shadow-sm'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          PRN
        </button>
      </div>

      {/* Med List */}
      <div className="space-y-3">
        {meds.map((med, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="font-medium text-gray-900">{med.name}</p>
                <p className="text-sm text-gray-600">{med.dose}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">
                  {activeTab === 'scheduled' ? 'Scheduled' : 'PRN'}
                </p>
                <div
                  className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    activeTab === 'scheduled'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {activeTab === 'scheduled' ? 'Due Now' : 'Available'}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{med.time}</p>
                <p className="text-xs text-gray-500">{med.instructions}</p>
              </div>
              <button
                className={`px-3 py-1 text-white rounded text-xs hover:opacity-90 ${
                  activeTab === 'scheduled'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-orange-600 hover:bg-orange-700'
                }`}
              >
                {activeTab === 'scheduled' ? 'Administer' : 'Give PRN'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
