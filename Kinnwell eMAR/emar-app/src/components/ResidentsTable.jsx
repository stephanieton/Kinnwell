import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ResidentsTable({ residents }) {
  // calculate how many residents are completed
  const completedCount = residents.filter((r) => r.status === 'completed').length;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Filters Row */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center space-x-4">
          {['Current Shift', 'Time Window', 'Facility', 'Status'].map((filter) => (
            <select
              key={filter}
              className="border border-gray-300 rounded-md px-3 py-1 text-sm"
            >
              <option>{filter}</option>
            </select>
          ))}
        </div>
      </div>

      {/* Residents List */}
      <div className="px-6 py-4">
        <div className="flex items-center mb-4">
          <ChevronDown className="w-4 h-4 text-gray-400 mr-2" />
          <span className="text-sm font-medium text-gray-700">
            Morning: 8:00 AM - 10:00 AM
          </span>
          <span className="ml-auto text-sm text-gray-500">
            {completedCount} of {residents.length} residents serviced
          </span>
        </div>

        <div className="space-y-4">
          {residents.map((resident) => (
            <div
              key={resident.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              {/* Resident Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={resident.photo}
                  alt={resident.name}
                  className="w-12 h-12 rounded-full bg-gray-300"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    {/* Resident name links to detail page */}
                    <Link
                      to={`/resident/${resident.id}`}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      {resident.name}
                    </Link>
                    <span className="text-sm text-gray-500">#{resident.room}</span>
                  </div>
                  <p className="text-sm text-gray-600">{resident.time}</p>
                  <p className="text-sm text-gray-600">{resident.medication}</p>
                  {resident.specialInstructions && (
                    <p className="text-xs text-blue-600">Special Instructions</p>
                  )}
                </div>
              </div>

              {/* Status + Action */}
              <div className="flex items-center space-x-4">
                {resident.status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : (
                  <AlertCircle className="w-6 h-6 text-red-500" />
                )}
                {/* Button links to detail page */}
                <Link
                  to={`/resident/${resident.id}`}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                >
                  Administer Meds
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
