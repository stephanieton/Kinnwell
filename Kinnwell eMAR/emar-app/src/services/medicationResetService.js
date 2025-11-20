// src/services/medicationResetService.js

/**
 * Check if a medication needs to be reset based on its frequency
 * and last administered date
 */
export const shouldResetMedication = (medication) => {
  // If never been given, don't reset
  if (!medication.medicationLastAdministeredDate) {
    return false;
  }
  
  // Get today's date in YYYY-MM-DD format
  const today = new Date();
  const todayString = today.toISOString().split('T')[0];
  
  // Compare date strings directly
  const lastGivenDateString = medication.medicationLastAdministeredDate;
  
  console.log(`🔍 Checking reset for ${medication.medicationName}:`, {
    lastDate: lastGivenDateString,
    today: todayString,
    frequency: medication.medicationFrequency,
    isSameDay: lastGivenDateString === todayString
  });
  
  // If administered today, NEVER reset
  if (lastGivenDateString === todayString) {
    console.log(`✅ Same day - NO RESET for ${medication.medicationName}`);
    return false;
  }
  
  // Parse dates for day difference calculation
  const lastGivenDate = new Date(lastGivenDateString);
  const todayDate = new Date(todayString);
  
  // Calculate difference in days
  const daysDifference = Math.floor((todayDate - lastGivenDate) / (1000 * 60 * 60 * 24));
  
  // Determine if reset is needed based on frequency
  let shouldReset = false;
  
  switch (medication.medicationFrequency) {
    case 'daily':
      // Reset if last given was yesterday or earlier
      shouldReset = daysDifference >= 1;
      break;
      
    case 'twice-daily':
      // Reset at start of new day (both doses given in same day)
      shouldReset = daysDifference >= 1;
      break;
      
    case 'weekly':
      // Reset if it's been 7 or more days
      shouldReset = daysDifference >= 7;
      break;
      
    case 'as-needed':
      // PRN medications don't auto-reset
      shouldReset = false;
      break;
      
    default:
      // Unknown frequency, don't reset
      shouldReset = false;
      break;
  }
  
  if (shouldReset) {
    console.log(`⚠️ WILL RESET: ${medication.medicationName} (${daysDifference} days old)`);
  }
  
  return shouldReset;
};

/**
 * Reset medication status if needed based on frequency
 */
export const resetMedicationIfNeeded = (medication) => {
  if (shouldResetMedication(medication)) {
    console.log(`🔄 Resetting medication: ${medication.medicationName} (last given: ${medication.medicationLastAdministeredDate})`);
    
    return {
      ...medication,
      isMedicationCompleted: false,
      isMedicationMissed: false,
      medicationCompletedTime: null
      // Keep medicationLastAdministeredDate to track history
    };
  }
  return medication;
};

/**
 * Process all medications in schedule data and reset as needed
 * This function is called every time schedule data is fetched
 * NOTE: This MUTATES the original data to preserve administration changes
 */
export const processScheduleDataResets = (scheduleData) => {
  // Process each shift - mutate in place to preserve changes
  Object.keys(scheduleData.scheduleByShift).forEach(shiftKey => {
    const shift = scheduleData.scheduleByShift[shiftKey];
    
    // Process each resident in the shift
    shift.residentsInShift.forEach(resident => {
      // Process all medications for this resident
      resident.medicationsForShift.forEach((med, index) => {
        const resetMed = resetMedicationIfNeeded(med);
        // Only update if medication was actually reset
        if (resetMed !== med) {
          resident.medicationsForShift[index] = resetMed;
        }
      });
    });
  });
  
  return scheduleData;
};

/**
 * Get a human-readable description of when a medication will reset
 */
export const getResetDescription = (medication) => {
  if (!medication.medicationLastAdministeredDate) {
    return 'Not yet administered';
  }
  
  switch (medication.medicationFrequency) {
    case 'daily':
      return 'Resets daily';
    case 'twice-daily':
      return 'Given twice per day';
    case 'weekly':
      return 'Resets weekly';
    case 'as-needed':
      return 'PRN - As needed';
    default:
      return 'Unknown frequency';
  }
};