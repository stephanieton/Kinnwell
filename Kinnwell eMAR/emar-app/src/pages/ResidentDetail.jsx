import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const mockResidents = {
  1: {
    id: 1,
    name: 'Rose Anderson',
    room: '102A',
    birthDate: 'May 4, 1951',
    age: 74,
    photo: '/api/placeholder/160/160',
    diagnoses: ['Hypertension'],
    dietaryRestrictions: 'Low sodium, Diabetic diet. No dairy',
    specialNotes: 'Uses walker',
    primaryPhysician: 'Dr. Johnson',
    activeMeds: 4,
    nextDue: '9:00 PM',
    scheduled: [
      { id: 'm1', name: 'ATORVASTATIN', dose: '5mg | 1 tab', time: 'Daily, 9:00 AM', instructions: 'Last given: 9:04 AM' },
      { id: 'm2', name: 'ATORVASTATIN', dose: '5mg | 1 tab', time: 'Daily, 8:00 AM', instructions: 'Last given: 8:04 AM' },
      { id: 'm3', name: 'ATORVASTATIN', dose: '5mg | 1 tab', time: 'Daily, 8:00 AM', instructions: 'Last given: 8:04 AM' }
    ],
    prn: [
      { id: 'p1', name: 'TYLENOL', dose: '650mg | 2 tabs', time: 'As needed for pain', instructions: 'Last given: Yesterday 3:00 PM' }
    ]
  }
};

export default function ResidentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const resident = mockResidents[id];
  const [activeTab, setActiveTab] = useState('scheduled');

  if (!resident) return <p className="p-6">Resident not found</p>;

  const meds = activeTab === 'scheduled' ? resident.scheduled : resident.prn;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Back button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-blue-600 hover:underline"
        >
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Medpass
        </button>
      </div>

      {/* Page header context */}
      <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
        <span>Assisted Living</span>
        <span>Morning 8:00 AM - 10:00 AM</span>
        <span>Resident 1 of 6</span>
        <span>Next: Mary Smith, Room 104B</span>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT COLUMN: Resident summary */}
        <div className="col-span-4">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold mb-4">{resident.name}</h2>
            <img
              src={resident.photo}
              alt={resident.name}
              className="w-40 h-40 rounded-lg object-cover mb-4"
            />
            <p className="text-sm text-gray-600 mb-2">
              {resident.birthDate} ({resident.age}) | Room: {resident.room}
            </p>

            <div className="text-sm text-gray-700 space-y-2">
              <p><strong>Diagnoses:</strong> {resident.diagnoses.join(', ')}</p>
              <p><strong>Dietary Restrictions:</strong> {resident.dietaryRestrictions}</p>
              <p><strong>Special Notes:</strong> {resident.specialNotes}</p>
              <p><strong>Primary Physician:</strong> {resident.primaryPhysician}</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Medications */}
        <div className="col-span-8">
          <h2 className="text-xl font-semibold mb-4">Medications</h2>

          {/* Summary */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
            <p className="text-sm text-gray-600">
              {resident.activeMeds} active meds | Next due: {resident.nextDue}
            </p>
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

          {/* Medication cards */}
          <div className="space-y-3">
            {meds.map((med) => (
              <div
                key={med.id}
                className="flex items-center justify-between border border-gray-200 rounded-lg p-4"
              >
                <div>
                  <p className="font-semibold text-gray-900 uppercase">{med.name}</p>
                  <p className="text-sm text-gray-600">{med.dose}</p>
                  <p className="text-xs text-gray-500">{med.time}</p>
                  <p className="text-xs text-gray-500">{med.instructions}</p>
                </div>
                <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm">
                  Administer
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
