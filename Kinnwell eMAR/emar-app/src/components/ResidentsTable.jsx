import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, Home, Check } from 'lucide-react';
import { getCurrentShift, getShiftLabel } from '../utils/shiftUtils';
import * as scheduleHelpers from '../utils/scheduleHelpers';

// CustomDropdown stays the same...
function CustomDropdown({ options, value, onChange, isAutoSelected = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="custom-dropdown" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="custom-dropdown-button"
        style={isAutoSelected ? { backgroundColor: '#EFF6FF' } : {}}
      >
        {value}
      </button>
      
      <ChevronDown 
        className={`custom-dropdown-icon ${isOpen ? 'open' : ''}`}
        size={20}
      />

      {isOpen && (
        <div className="custom-dropdown-menu">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setIsOpen(false);
              }}
              className={`custom-dropdown-option ${value === option ? 'selected' : ''}`}
            >
              <span>{option}</span>
              {value === option && (
                <Check className="custom-dropdown-checkmark" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ResidentsTable({ scheduleData, residents = [] }) {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    shift: getCurrentShift(),
    facility: 'All Facilities',
    status: 'All Statuses'
  });
  const [isShiftAutoSelected, setIsShiftAutoSelected] = useState(true);
  
  const filterOptions = {
    shifts: ['Morning', 'Lunch', 'Evening', 'Bedtime', 'Nocturnal', 'All Shifts'],
    facilities: ['All Facilities', 'Assisted Living', 'Memory Care', 'Skilled Nursing'],
    statuses: ['All Statuses', 'Completed', 'Missed', 'Pending']
  };

  const displayShift = selectedFilters.shift;
  const displayTime = getShiftLabel(selectedFilters.shift);

  // Get residents for selected shift
  let filteredResidents;
  if (selectedFilters.shift === 'All Shifts') {
    filteredResidents = residents;
  } else {
    filteredResidents = scheduleHelpers.getResidentsByShift(scheduleData, selectedFilters.shift);
  }

  // Apply facility filter
  filteredResidents = filteredResidents.filter(resident => {
    if (selectedFilters.facility !== 'All Facilities') {
      if (resident.residentFacility !== selectedFilters.facility) return false;
    }
    return true;
  });

  // Apply status filter (calculate status from medications)
  filteredResidents = filteredResidents.filter(resident => {
    if (selectedFilters.status !== 'All Statuses') {
      const allCompleted = resident.medicationsForShift.every(med => med.isMedicationCompleted);
      const anyMissed = resident.medicationsForShift.some(med => med.isMedicationMissed);
      
      if (selectedFilters.status === 'Completed' && !allCompleted) return false;
      if (selectedFilters.status === 'Missed' && !anyMissed) return false;
      if (selectedFilters.status === 'Pending' && (allCompleted || anyMissed)) return false;
    }
    return true;
  });

  const completedCount = filteredResidents.filter(r => 
    r.medicationsForShift.every(med => med.isMedicationCompleted)
  ).length;

  // Helper to determine resident status
  const getResidentStatus = (resident) => {
    const allCompleted = resident.medicationsForShift.every(med => med.isMedicationCompleted);
    const anyMissed = resident.medicationsForShift.some(med => med.isMedicationMissed);
    
    if (allCompleted) return 'completed';
    if (anyMissed) return 'missed';
    return 'pending';
  };

  return (
    <div>
      {/* Filters Bar */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
        <div className="flex items-center space-x-4">
          <CustomDropdown
            options={filterOptions.shifts}
            value={selectedFilters.shift}
            onChange={(value) => {
              setSelectedFilters({ ...selectedFilters, shift: value });
              setIsShiftAutoSelected(false);
            }}
            isAutoSelected={isShiftAutoSelected}
          />
          <CustomDropdown
            options={filterOptions.facilities}
            value={selectedFilters.facility}
            onChange={(value) => setSelectedFilters({ ...selectedFilters, facility: value })}
          />
          <CustomDropdown
            options={filterOptions.statuses}
            value={selectedFilters.status}
            onChange={(value) => setSelectedFilters({ ...selectedFilters, status: value })}
          />
        </div>
      </div>

      {/* Residents Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div 
          className="px-6 py-6 border-b border-gray-200 flex items-center justify-between cursor-pointer"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <div className="flex items-center space-x-4">
            {isCollapsed ? <ChevronDown className="w-5 h-5 text-[#1B2B3A]" /> : <ChevronUp className="w-5 h-5 text-[#1B2B3A]" />}
            <span className="text-base font-bold text-[#1B2B3A]">
              {displayTime ? `${displayShift}: ${displayTime}` : displayShift}
            </span>
          </div>
          <span className="text-sm text-gray-500 font-medium">
            {completedCount} of {filteredResidents.length} residents serviced
          </span>
        </div>

        {!isCollapsed && (
          <div className="px-6 py-4">
            {filteredResidents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No residents scheduled for this shift
              </div>
            ) : (
              <div className="space-y-4">
                {filteredResidents.map((resident) => {
                  const status = getResidentStatus(resident);
                  
                  return (
                    <div
                      key={resident.residentId}
                      onClick={() => navigate(`/resident/${resident.residentId}`)}
                      className="flex items-center justify-between p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 transition-all hover:shadow-sm cursor-pointer"
                    >
                      <div className="flex items-start space-x-4">
                        <img
                          src={resident.residentPhoto}
                          alt={resident.residentName}
                          className="w-16 h-20 rounded-lg object-cover bg-gray-100 border border-gray-200"
                        />

                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className="font-bold text-[#1B2B3A] text-base">
                              {resident.residentName}
                            </span>
                            <Home className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">#{resident.residentRoom}</span>
                          </div>

                          <div className="space-y-1">
                            {resident.medicationsForShift && resident.medicationsForShift.map((med, index) => (
                              <div key={index} className="flex items-baseline space-x-2">
                                <span className="font-semibold text-sm text-gray-700">
                                  {med.medicationScheduledTime}
                                </span>
                                <span className="text-sm text-[#1B2B3A]">
                                  {med.medicationForm} of {med.medicationName} ({med.medicationDosage})
                                </span>
                              </div>
                            ))}
                          </div>

                          {resident.residentNotes && (
                            <p className="text-sm text-gray-900 font-medium mt-2">
                              Special Instructions: {resident.residentNotes}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        {status === 'completed' ? (
                          <div className="px-5 py-2.5 bg-green-50 text-green-700 rounded-xl font-semibold text-sm border border-green-200">
                            Administered
                          </div>
                        ) : status === 'missed' ? (
                          <div className="px-5 py-2.5 bg-red-50 text-red-700 rounded-xl font-semibold text-sm border border-red-200">
                            Missed
                          </div>
                        ) : (
                          <div className="px-5 py-2.5 bg-amber-50 text-amber-700 rounded-xl font-semibold text-sm border border-amber-200">
                            Pending
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}