// src/services/medicationResetService.js

/**
 * Check if a medication needs to be reset based on its frequency
 * and last administered date
 */
export const shouldResetMedication = (medication) => {
  if (!medication.medicationLastAdministeredDate) {
    return false; // Never been given, don't reset
  }
  
  const lastGivenDate = new Date(medication.medicationLastAdministeredDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset to start of day
  lastGivenDate.setHours(0, 0, 0, 0);
  
  const daysDifference = Math.floor((today - lastGivenDate) / (1000 * 60 * 60 * 24));
  
  switch (medication.medicationFrequency) {
    case 'daily':
      return daysDifference >= 1; // Reset if last given yesterday or earlier
    case 'twice-daily':
      return daysDifference >= 1; // Reset at start of new day
    case 'weekly':
      return daysDifference >= 7;
    default:
      return false;
  }
};

/**
 * Reset medication status if needed based on frequency
 */
export const resetMedicationIfNeeded = (medication) => {
  if (shouldResetMedication(medication)) {
    return {
      ...medication,
      isMedicationCompleted: false,
      isMedicationMissed: false,
      medicationCompletedTime: null
    };
  }
  return medication;
};

/**
 * Process all medications in schedule data and reset as needed
 */
export const processScheduleDataResets = (scheduleData) => {
  const updatedSchedule = { ...scheduleData };
  
  Object.keys(updatedSchedule.scheduleByShift).forEach(shiftKey => {
    const shift = updatedSchedule.scheduleByShift[shiftKey];
    
    shift.residentsInShift = shift.residentsInShift.map(resident => ({
      ...resident,
      medicationsForShift: resident.medicationsForShift.map(med => 
        resetMedicationIfNeeded(med)
      )
    }));
  });
  
  return updatedSchedule;
};