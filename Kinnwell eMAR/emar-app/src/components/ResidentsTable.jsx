import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, Home, Check } from 'lucide-react';
import { getCurrentShift, getShiftLabel, isResidentInShift } from '../utils/shiftUtils';

// Custom Dropdown Component
function CustomDropdown({ label, options, value, onChange }) {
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

export default function ResidentsTable({ residents = [] }) {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    shift: getCurrentShift(),
    facility: 'Facility',
    status: 'Status'
  });
  
  const filterOptions = {
    'Current Shift': ['Morning', 'Lunch', 'Evening', 'Bedtime', 'All Shifts'],
    'Facility': ['Facility', 'All Facilities', 'Assisted Living', 'Memory Care', 'Skilled Nursing'],
    'Status': ['Status', 'All Statuses', 'Completed', 'Missed', 'Pending']
  };

  // Use the actual current shift for display, not the filter value
  const actualCurrentShift = getCurrentShift();
  const displayShift = selectedFilters.shift;
  const displayTime = getShiftLabel(selectedFilters.shift);

  // Filter residents based on selected shift - MUST BE DEFINED BEFORE completedCount
  const filteredResidents = residents.filter(resident => {
   
    
    // If "All Shifts" is selected, show all residents
    if (selectedFilters.shift === 'All Shifts') {
      return true;
    }

    // Check if resident has medications for this shift
    if (resident.medications && resident.medications.length > 0) {
      return resident.medications.some(med => {
        // Extract time from medication (e.g., "8:00 AM")
        const medTime = med.time;
        const timeParts = medTime.split(':');
        const hour = parseInt(timeParts[0]);
        const isPM = medTime.includes('PM');
        
        // Convert to 24-hour format
        let hour24 = hour;
        if (isPM && hour !== 12) {
          hour24 = hour + 12;
        } else if (!isPM && hour === 12) {
          hour24 = 0;
        }

        // Match medication time to shift time ranges
        const shiftRanges = {
          'Morning': { start: 8, end: 10 },
          'Lunch': { start: 12, end: 14 },
          'Evening': { start: 17, end: 19 },
          'Bedtime': { start: 21, end: 23 }
        };

        const range = shiftRanges[selectedFilters.shift];
        if (!range) return true; // If no range found, show all
        
        return hour24 >= range.start && hour24 < range.end;
      });
    }

    return false;
  });

  // NOW calculate completedCount AFTER filteredResidents is defined
  const completedCount = filteredResidents.filter((r) => r.status === 'completed').length;

  return (
    <div>
      {/* Filters Bar */}
      <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
        <div className="flex items-center space-x-4">
          <CustomDropdown
            label="Current Shift"
            options={filterOptions['Current Shift']}
            value={selectedFilters.shift}
            onChange={(value) => {
              setSelectedFilters({ ...selectedFilters, shift: value });
            }}
          />
          <CustomDropdown
            label="Facility"
            options={filterOptions['Facility']}
            value={selectedFilters.facility}
            onChange={(value) => setSelectedFilters({ ...selectedFilters, facility: value })}
          />
          <CustomDropdown
            label="Status"
            options={filterOptions['Status']}
            value={selectedFilters.status}
            onChange={(value) => setSelectedFilters({ ...selectedFilters, status: value })}
          />
        </div>
      </div>

      {/* Residents Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {/* Collapsible Header */}
        <div 
          className="px-6 py-6 border-b border-gray-200 flex items-center justify-between cursor-pointer transition-colors"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <div className="flex items-center space-x-4">
            {isCollapsed ? (
              <ChevronDown className="w-5 h-5 text-[#1B2B3A]" />
            ) : (
              <ChevronUp className="w-5 h-5 text-[#1B2B3A]" />
            )}
            <span className="text-base font-bold text-[#1B2B3A]">
              {displayTime ? `${displayShift}: ${displayTime}` : displayShift}
            </span>
          </div>
          <span className="text-sm text-gray-500 font-medium">
            {completedCount} of {filteredResidents.length} residents serviced
          </span>
        </div>

        {/* Residents List */}
        {!isCollapsed && (
          <div className="px-6 py-4">
            {filteredResidents.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No residents scheduled for this shift
              </div>
            ) : (
              <div className="space-y-4">
                {filteredResidents.map((resident) => (
                  <div
                    key={resident.id}
                    onClick={() => navigate(`/resident/${resident.id}`)}
                    className="flex items-center justify-between p-4 bg-white border-2 border-gray-200 rounded-xl hover:border-gray-300 transition-all hover:shadow-sm cursor-pointer"
                  >
                    {/* Left side - Photo and Info */}
                    <div className="flex items-start space-x-4">
                      {/* Photo */}
                      <img
                        src={resident.photo}
                        alt={resident.name}
                        className="w-16 h-20 rounded-lg object-cover bg-gray-100 border border-gray-200"
                      />

                      {/* Info */}
                      <div className="flex-1">
                        {/* Name and Room */}
                        <div className="flex items-center space-x-2 mb-2">
                          <span className="font-bold text-[#1B2B3A] text-base">
                            {resident.name}
                          </span>
                          <Home className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-600">#{resident.room}</span>
                        </div>

                        {/* Medications */}
                        <div className="space-y-1">
                          {resident.medications && resident.medications.map((med, index) => (
                            <div key={index} className="flex items-baseline space-x-2">
                              <span className="font-semibold text-sm text-gray-700">{med.time}</span>
                              <span className="text-sm text-[#1B2B3A]">
                                {med.dose} of <span className="font-medium">{med.name}</span>
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Special Instructions */}
                        {resident.specialInstructions && (
                          <p className="text-sm text-gray-900 font-medium mt-2">
                            Special Instructions: {resident.specialInstructions}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right side - Status Badge */}
                    <div className="flex-shrink-0">
                      {resident.status === 'completed' ? (
                        <div className="px-5 py-2.5 bg-green-50 text-green-700 rounded-xl font-semibold text-sm border border-green-200">
                          Administered
                        </div>
                      ) : (
                        <div className="px-5 py-2.5 bg-red-50 text-red-700 rounded-xl font-semibold text-sm border border-red-200">
                          Unadministered
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}