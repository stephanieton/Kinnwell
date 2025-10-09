import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, CheckCircle2, AlertCircle, Home } from 'lucide-react';

export default function ResidentsTable({ residents }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const completedCount = residents.filter((r) => r.status === 'completed').length;
  const filterOptions = {
  'Current Shift': ['Morning', 'Lunch', 'Evening', 'Bedtime'],
  Facility: ['Assisted Living', 'Memory Care', 'Skilled Nursing'],
  Status: ['All', 'Completed', 'Missed', 'Pending']
};

  return (
    <div>
      {/* Filters Bar - Separate from table */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 ">
        <div className="text-lg font-bold text-[#1B2B3A] flex items-center space-x-8">
          {['Current Shift', 'Facility', 'Status'].map((filter) => (
            <div key={filter} className="relative">
              <select
                className="
                  rounded-md
                  pl-4 pr-10
                  py-2.5
                  text-base font-bold
                  text-[#1B2B3A]
                  bg-transparent
                  border border-transparent
                  focus:outline-none
                  appearance-none
                  cursor-pointer
                  hover:bg-gray-50
                "
                defaultValue=""
              >
                <option disabled value="">
                  {filter}
                </option>
                {filterOptions[filter].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

    {/* ChevronDown icon */}
    <ChevronDown
      className="absolute right-2 top-1/2 -translate-y-1/2 text-[#1B2B3A] pointer-events-none w-4 h-4"
    />
  </div>
))}



        </div>
      </div>

      {/* Residents Table */}
      <div className="bg-white rounded-2xl shadow-sm">
        {/* Collapsible Header */}
        <div 
          className="px-6 py-6 border-b border-gray-200 flex items-center justify-between cursor-pointer"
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
                  className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors"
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

                  {/* Right side - Status Button */}
                  <div className="flex-shrink-0">
                    {resident.status === 'completed' ? (
                      <button className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-medium text-sm border border-green-300">
                        Administered
                      </button>
                    ) : (
                      <button className="px-4 py-2 bg-red-100 text-red-700 rounded-lg font-medium text-sm border border-red-300">
                        Unadministered
                      </button>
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