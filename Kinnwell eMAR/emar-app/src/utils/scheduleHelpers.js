// src/utils/scheduleHelpers.js

// Get all residents across all shifts
export const getAllResidents = (scheduleData) => {
  const residents = [];
  const shifts = scheduleData.scheduleByShift;
  
  Object.keys(shifts).forEach(shiftKey => {
    shifts[shiftKey].residentsInShift.forEach(resident => {
      residents.push({
        ...resident,
        shift: shifts[shiftKey].shiftName
      });
    });
  });
  return residents;
};

// Get residents for specific shift
export const getResidentsByShift = (scheduleData, shiftName) => {
  const shiftKey = shiftName.toLowerCase();
  return scheduleData.scheduleByShift[shiftKey]?.residentsInShift || [];
};

// Find resident by ID
export const findResidentById = (scheduleData, residentId) => {
  const shifts = scheduleData.scheduleByShift;
  
  for (const shiftKey in shifts) {
    const shift = shifts[shiftKey];
    const resident = shift.residentsInShift.find(r => r.residentId === parseInt(residentId));
    
    if (resident) {
      return {
        resident,
        shift: shiftKey,
        shiftInfo: {
          name: shift.shiftName,
          timeRange: shift.shiftTimeRange
        }
      };
    }
  }
  return null;
};

// Count total medications in a shift
export const getTotalMedicationsForShift = (scheduleData, shiftName) => {
  const shiftKey = shiftName.toLowerCase();
  const residents = scheduleData.scheduleByShift[shiftKey]?.residentsInShift || [];
  
  let total = 0;
  residents.forEach(resident => {
    total += resident.medicationsForShift.filter(med => !med.isPRN).length;
  });
  return total;
};

// Count completed medications
export const getCompletedMedicationsForShift = (scheduleData, shiftName) => {
  const shiftKey = shiftName.toLowerCase();
  const residents = scheduleData.scheduleByShift[shiftKey]?.residentsInShift || [];
  
  let completed = 0;
  residents.forEach(resident => {
    completed += resident.medicationsForShift.filter(
      med => !med.isPRN && med.isMedicationCompleted
    ).length;
  });
  return completed;
};

// Count missed medications
export const getMissedMedicationsForShift = (scheduleData, shiftName) => {
  const shiftKey = shiftName.toLowerCase();
  const residents = scheduleData.scheduleByShift[shiftKey]?.residentsInShift || [];
  
  let missed = 0;
  residents.forEach(resident => {
    missed += resident.medicationsForShift.filter(
      med => !med.isPRN && med.isMedicationMissed
    ).length;
  });
  return missed;
};

// Get shifts array for MedpassProgress
export const getShiftsArray = (scheduleData) => {
  const shifts = scheduleData.scheduleByShift;
  const shiftOrder = ['morning', 'lunch', 'evening', 'bedtime', 'nocturnal'];
  
  return shiftOrder.map(key => {
    const shift = shifts[key];
    const total = getTotalMedicationsForShift(scheduleData, shift.shiftName);
    const completed = getCompletedMedicationsForShift(scheduleData, shift.shiftName);
    const missed = getMissedMedicationsForShift(scheduleData, shift.shiftName);
    
    return {
      name: shift.shiftName,
      total,
      completed,
      missed
    };
  });
};

// Get missed count across all shifts
export const getMissedCount = (scheduleData) => {
  let count = 0;
  const shifts = scheduleData.scheduleByShift;
  
  Object.keys(shifts).forEach(shiftKey => {
    count += getMissedMedicationsForShift(scheduleData, shifts[shiftKey].shiftName);
  });
  return count;
};

// Get next/previous resident (for navigation)
export const getNextResident = (scheduleData, currentResidentId, currentShift) => {
  const residents = scheduleData.scheduleByShift[currentShift]?.residentsInShift || [];
  const currentIndex = residents.findIndex(r => r.residentId === currentResidentId);
  
  if (currentIndex === -1 || currentIndex === residents.length - 1) {
    return null;
  }
  return residents[currentIndex + 1];
};

export const getResidentPosition = (scheduleData, currentResidentId, currentShift) => {
  const residents = scheduleData.scheduleByShift[currentShift]?.residentsInShift || [];
  const currentIndex = residents.findIndex(r => r.residentId === currentResidentId);
  
  if (currentIndex === -1) return { position: 0, total: 0 };
  
  return {
    position: currentIndex + 1,
    total: residents.length
  };
};