// src/utils/shiftUtils.js

export const SHIFT_TIMES = {
  'Morning': { start: 8, end: 10, label: '8:00 AM - 10:00 AM' },
  'Lunch': { start: 12, end: 14, label: '12:00 PM - 2:00 PM' },
  'Evening': { start: 17, end: 19, label: '5:00 PM - 7:00 PM' },
  'Bedtime': { start: 21, end: 23, label: '9:00 PM - 11:00 PM' }
};

export const SHIFT_ORDER = ['Morning', 'Lunch', 'Evening', 'Bedtime'];

/**
 * Get the current shift based on the time of day
 */
export const getCurrentShift = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const timeInMinutes = hours * 60 + minutes;
  
  for (const [shiftName, times] of Object.entries(SHIFT_TIMES)) {
    const startMinutes = times.start * 60;
    const endMinutes = times.end * 60;
    
    if (timeInMinutes >= startMinutes && timeInMinutes < endMinutes) {
      return shiftName;
    }
  }
  
  // If outside shift hours, find the next upcoming shift or previous shift
  const shiftOrder = ['Morning', 'Lunch', 'Evening', 'Bedtime'];
  
  // Find the last completed shift
  for (let i = shiftOrder.length - 1; i >= 0; i--) {
    const shiftName = shiftOrder[i];
    const endMinutes = SHIFT_TIMES[shiftName].end * 60;
    if (timeInMinutes >= endMinutes) {
      return shiftName; // Return the most recent completed shift
    }
  }
  
  // If before all shifts (very early morning), return Bedtime (previous night)
  return 'Bedtime';
};

/**
 * Get the next shift and time until it starts
 */
export const getNextShift = () => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  
  // Find the next shift
  for (const shiftName of SHIFT_ORDER) {
    const shiftStartMinutes = SHIFT_TIMES[shiftName].start * 60;
    
    if (currentTimeInMinutes < shiftStartMinutes) {
      const minutesUntilShift = shiftStartMinutes - currentTimeInMinutes;
      const hoursUntil = Math.floor(minutesUntilShift / 60);
      const minutesUntil = minutesUntilShift % 60;
      
      return {
        name: shiftName,
        timeUntil: `${hoursUntil}h ${minutesUntil}m`
      };
    }
  }
  
  // If no shift today, next is tomorrow's Morning
  const tomorrowMorningMinutes = (24 * 60) - currentTimeInMinutes + (SHIFT_TIMES.Morning.start * 60);
  const hoursUntil = Math.floor(tomorrowMorningMinutes / 60);
  const minutesUntil = tomorrowMorningMinutes % 60;
  
  return {
    name: 'Morning',
    timeUntil: `${hoursUntil}h ${minutesUntil}m`
  };
};

/**
 * Get the display label for a shift
 */
export const getShiftLabel = (shiftName) => {
  if (shiftName === 'All Shifts') {
    return ''; // No time range for All Shifts
  }
  return SHIFT_TIMES[shiftName]?.label || '';
};

/**
 * Check if a resident has medications scheduled for a specific shift
 */
export const isResidentInShift = (resident, shiftName) => {
  // If "All Shifts" is selected, show all residents
  if (shiftName === 'All Shifts') {
    return true;
  }

  // Check if resident has medications for this shift
  if (!resident.medications?.length) {
    return false;
  }

  return resident.medications.some(med => {
    // Extract time from medication (e.g., "8:00 AM")
    const timeParts = med.time.split(':');
    const hour = parseInt(timeParts[0]);
    const isPM = med.time.includes('PM');
    
    // Convert to 24-hour format
    let hour24 = hour;
    if (isPM && hour !== 12) {
      hour24 = hour + 12;
    } else if (!isPM && hour === 12) {
      hour24 = 0;
    }

    // Get the shift range
    const range = SHIFT_TIMES[shiftName];
    if (!range) return false;
    
    // Check if medication time falls within shift range
    return hour24 >= range.start && hour24 < range.end;
  });
};