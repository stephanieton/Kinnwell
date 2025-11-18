// src/utils/alertHelpers.js
// Alert generation system for medication management

/**
 * Alert Types and their visual properties
 */
export const ALERT_TYPES = {
  ERROR: {
    type: 'error',
    color: 'red',
    iconColor: 'text-red-400',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200'
  },
  WARNING: {
    type: 'warning',
    color: 'amber',
    iconColor: 'text-amber-500',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200'
  },
  INFO: {
    type: 'info',
    color: 'blue',
    iconColor: 'text-blue-400',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200'
  }
};

/**
 * Generate alerts based on scheduleData
 * This function analyzes the data and creates appropriate alerts
 */
export const generateAlerts = (scheduleData) => {
  const alerts = [];

  // 1. Check for MISSED medications (ERROR - Red)
  const missedCount = getMissedMedicationsCount(scheduleData);
  if (missedCount > 0) {
    alerts.push({
      id: 'missed-meds',
      type: ALERT_TYPES.ERROR.type,
      severity: 'high',
      message: `${missedCount} missed ${missedCount === 1 ? 'pass' : 'passes'}`,
      count: missedCount,
      actionLabel: 'View',
      action: 'navigate-missed',
      data: { missedCount }
    });
  }

  // 2. Check for LOW SUPPLY medications (WARNING - Yellow)
  const lowSupplyMeds = getLowSupplyMedications(scheduleData);
  if (lowSupplyMeds.length > 0) {
    alerts.push({
      id: 'low-supply',
      type: ALERT_TYPES.WARNING.type,
      severity: 'medium',
      message: `Medication supply is running low (${lowSupplyMeds.length})`,
      count: lowSupplyMeds.length,
      actionLabel: 'Reorder',
      action: 'reorder-medications',
      data: { medications: lowSupplyMeds }
    });
  }

  // REMOVED: Pending passes alert (not really an alert - just normal workflow)
  // REMOVED: Overdue alert (same as missed - redundant)

  // Sort alerts by severity (high -> medium)
  const severityOrder = { high: 0, medium: 1 };
  return alerts.sort((a, b) => severityOrder[a.severity] - severityOrder[b.severity]);
};

/**
 * Helper functions to count different scenarios
 */

// Count missed medications across all shifts
const getMissedMedicationsCount = (scheduleData) => {
  let count = 0;
  const shifts = scheduleData.scheduleByShift;
  
  Object.keys(shifts).forEach(shiftKey => {
    const shift = shifts[shiftKey];
    shift.residentsInShift.forEach(resident => {
      resident.medicationsForShift.forEach(med => {
        if (med.isMedicationMissed === true && !med.isPRN) {
          count++;
        }
      });
    });
  });
  
  return count;
};

// Count overdue medications (medications past their scheduled time)
const getOverdueMedicationsCount = (scheduleData) => {
  let count = 0;
  const now = new Date();
  const shifts = scheduleData.scheduleByShift;
  
  Object.keys(shifts).forEach(shiftKey => {
    const shift = shifts[shiftKey];
    shift.residentsInShift.forEach(resident => {
      resident.medicationsForShift.forEach(med => {
        if (!med.isMedicationCompleted && !med.isPRN && isOverdue(med.medicationScheduledTime, now)) {
          count++;
        }
      });
    });
  });
  
  return count;
};

// Get medications with low supply
const getLowSupplyMedications = (scheduleData) => {
  const lowSupplyMeds = [];
  const shifts = scheduleData.scheduleByShift;
  const seenMedications = new Set(); // Track unique medications
  
  Object.keys(shifts).forEach(shiftKey => {
    const shift = shifts[shiftKey];
    shift.residentsInShift.forEach(resident => {
      resident.medicationsForShift.forEach(med => {
        // Check if medication has supply info and is low (less than 7 days)
        if (med.medicationDaysSupplyRemaining && med.medicationDaysSupplyRemaining < 7) {
          const medKey = `${med.medicationName}-${med.medicationDosage}`;
          
          // Only add if we haven't seen this medication yet
          if (!seenMedications.has(medKey)) {
            seenMedications.add(medKey);
            lowSupplyMeds.push({
              name: med.medicationName,
              dosage: med.medicationDosage,
              supply: med.medicationDaysSupplyRemaining,
              residentId: resident.residentId,
              residentName: resident.residentName
            });
          }
        }
      });
    });
  });
  
  return lowSupplyMeds;
};

// Count pending medications in a specific shift
const getPendingMedicationsInShift = (scheduleData, shiftKey) => {
  const shift = scheduleData.scheduleByShift[shiftKey];
  if (!shift) return 0;
  
  let count = 0;
  shift.residentsInShift.forEach(resident => {
    resident.medicationsForShift.forEach(med => {
      if (!med.isMedicationCompleted && !med.isMedicationMissed && !med.isPRN) {
        count++;
      }
    });
  });
  
  return count;
};

// Check if medication is overdue
const isOverdue = (scheduledTime, currentTime) => {
  // Parse medication time (e.g., "9:00 AM")
  try {
    const [time, period] = scheduledTime.split(' ');
    const [hours, minutes] = time.split(':').map(Number);
    
    let hour24 = hours;
    if (period === 'PM' && hours !== 12) hour24 += 12;
    if (period === 'AM' && hours === 12) hour24 = 0;
    
    const medDate = new Date();
    medDate.setHours(hour24, minutes, 0, 0);
    
    // Consider overdue if more than 30 minutes past scheduled time
    return currentTime - medDate > 30 * 60 * 1000;
  } catch (error) {
    console.error('Error parsing medication time:', scheduledTime);
    return false;
  }
};

// Get current shift key (lowercase)
const getCurrentShiftKey = () => {
  const now = new Date();
  const hours = now.getHours();
  
  // Check Nocturnal first (crosses midnight)
  if (hours >= 23 || hours < 7) return 'nocturnal';
  if (hours >= 8 && hours < 12) return 'morning';
  if (hours >= 12 && hours < 17) return 'lunch';
  if (hours >= 17 && hours < 21) return 'evening';
  if (hours >= 21 && hours < 23) return 'bedtime';
  
  return 'morning'; // Default
};