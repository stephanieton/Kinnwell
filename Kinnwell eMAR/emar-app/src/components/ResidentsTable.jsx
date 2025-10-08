import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, CheckCircle2, AlertCircle, Home } from 'lucide-react';

export default function ResidentsTable({ residents }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const completedCount = residents.filter((r) => r.status === 'completed').length;

  return (
    <div>
      {/* Filters Bar - Separate from table */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 ">
        <div className="text-lg font-bold text-[#1B2B3A] flex items-center space-x-8">
          {['Current Shift', 'Facility', 'Status'].map((filter) => (
            <select
              key={filter}
              className="rounded-md px-4 py-2.5 text-base font-bold text-[#1B2B3A] bg-transparent focus:outline-none appearance-none cursor-pointer hover:bg-gray-50 "
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%231B2B3A' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 0.75rem center',
                paddingRight: '2.5rem'
              }}
            >
              <option>{filter}</option>
            </select>
          ))}
        </div>
      </div>

      {/* Residents Table */}
      <div className="bg-white rounded-2xl shadow-sm">
        {/* Collapsible Header */}
        <div 
          className="px-6 py-6 border-b border-gray-200 flex items-center justify-between cursor-pointer hover:bg-gray-50"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <div className="flex items-center space-x-4">
            {isCollapsed ? (
              <ChevronDown className="w-5 h-5 text-[#1B2B3A]" />
            ) : (
              <ChevronUp className="w-5 h-5 text-[#1B2B3A]" />
            )}
            <span className="text-base font-bold text-[#1B2B3A]">
              Morning: 8:00 AM - 10:00 AM
            </span>
          </div>
          <span className="text-sm text-gray-500">
            {completedCount} of {residents.length} residents serviced
          </span>
        </div>

        {/* Residents List - Collapsible */}
        {!isCollapsed && (
          <div className="px-6 py-4">
            <div className="space-y-4">
              {residents.map((resident) => (
                <div
                  key={resident.id}
                  className="flex items-start justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors"
                >
                  {/* Left side - Photo and Info */}
                  <div className="flex items-start space-x-4">
                    {/* Photo */}
                    <img
                      src={resident.photo}
                      alt={resident.name}
                      className="w-16 h-20 rounded-lg object-cover bg-gray-100"
                    />

                    {/* Info */}
                    <div className="flex-1">
                      {/* Name and Room */}
                      <div className="flex items-center space-x-2 mb-2">
                        <Link
                          to={`/resident/${resident.id}`}
                          className="font-bold text-[#1B2B3A] hover:underline text-base"
                        >
                          {resident.name}
                        </Link>
                        <Home className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-600">#{resident.room}</span>
                      </div>

                      {/* Medications - can display multiple */}
                      <div className="space-y-1">
                        {resident.medications ? (
                          resident.medications.map((med, index) => (
                            <div key={index} className="flex items-start space-x-2">
                                <div className="flex items-baseline space-x-2">
                                  <span className="font-semibold text-sm">{med.time}</span>
                                  <span className="text-sm text-[#1B2B3A]">
                                    {med.dose} of <span className="font-medium">{med.name}</span>
                                  </span>
                                </div>
                            </div>
                          ))
                        ) : (
                          <div className="flex items-start space-x-2">
                            <div className={`w-1 h-12 rounded-full ${
                              resident.status === 'completed' ? 'bg-green-500' : 
                              resident.status === 'missed' ? 'bg-red-500' : 
                              'bg-red-500'
                            }`} />
                            <div>
                              <div className="flex items-baseline space-x-2">
                                <span className="font-medium text-sm">{resident.time}</span>
                                <span className="text-sm text-gray-600">{resident.medication}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Special Instructions */}
                      {resident.specialInstructions && (
                        <p className="text-sm text-gray-900 font-medium mt-2">
                          Special Instructions:
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Right side - Status Icon */}
                  <div className="flex-shrink-0">
                    {resident.status === 'completed' ? (
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    ) : resident.status === 'missed' ? (
                      <AlertCircle className="w-8 h-8 text-red-500" />
                    ) : (
                      <AlertCircle className="w-8 h-8 text-red-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}