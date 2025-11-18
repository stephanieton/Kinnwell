
export const SHIFT_TIMES = {
  'Morning': { start: 8, end: 10, label: '8:00 AM - 10:00 AM' },
  'Lunch': { start: 12, end: 14, label: '12:00 PM - 2:00 PM' },
  'Evening': { start: 17, end: 19, label: '5:00 PM - 7:00 PM' },
  'Bedtime': { start: 21, end: 23, label: '9:00 PM - 11:00 PM' },
  'Nocturnal': { start: 23, end: 7, label: '11:00 PM - 7:00 AM' } // NEW
};

export const SHIFT_ORDER = ['Morning', 'Lunch', 'Evening', 'Bedtime', 'Nocturnal']; // Added Nocturnal

/**
 * Get the current shift based on the time of day
 */
export const getCurrentShift = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const timeInMinutes = hours * 60 + minutes;
  
  // Check Nocturnal first (spans midnight)
  if (hours >= 23 || hours < 7) {
    return 'Nocturnal';
  }
  
  for (const [shiftName, times] of Object.entries(SHIFT_TIMES)) {
    if (shiftName === 'Nocturnal') continue; // Already checked above
    
    const startMinutes = times.start * 60;
    const endMinutes = times.end * 60;
    
    if (timeInMinutes >= startMinutes && timeInMinutes < endMinutes) {
      return shiftName;
    }
  }
  
  // If outside shift hours, find the last completed shift
  const shiftOrder = ['Morning', 'Lunch', 'Evening', 'Bedtime', 'Nocturnal'];
  
  // Find the last completed shift
  for (let i = shiftOrder.length - 1; i >= 0; i--) {
    const shiftName = shiftOrder[i];
    const times = SHIFT_TIMES[shiftName];
    
    // Special handling for Nocturnal
    if (shiftName === 'Nocturnal') {
      if (hours >= 23 || hours < 7) {
        return shiftName;
      }
      continue;
    }
    
    const endMinutes = times.end * 60;
    if (timeInMinutes >= endMinutes) {
      return shiftName; // Return the most recent completed shift
    }
  }
  
  // If before all shifts (very early morning after Nocturnal), return Nocturnal
  return 'Nocturnal';
};

/**
 * Get the next shift and time until it starts
 */
export const getNextShift = () => {
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTimeInMinutes = currentHour * 60 + currentMinute;
  
  // Check shifts in order
  const shiftOrder = ['Morning', 'Lunch', 'Evening', 'Bedtime', 'Nocturnal'];
  
  for (const shiftName of shiftOrder) {
    const times = SHIFT_TIMES[shiftName];
    
    // Handle Nocturnal (crosses midnight)
    if (shiftName === 'Nocturnal') {
      const nocturnalStart = 23 * 60; // 11:00 PM
      
      if (currentTimeInMinutes < nocturnalStart) {
        const minutesUntilShift = nocturnalStart - currentTimeInMinutes;
        const hoursUntil = Math.floor(minutesUntilShift / 60);
        const minutesUntil = minutesUntilShift % 60;
        
        return {
          name: shiftName,
          timeUntil: `${hoursUntil}h ${minutesUntil}m`
        };
      }
      continue;
    }
    
    const shiftStartMinutes = times.start * 60;
    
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
  // Calculate time until 8 AM tomorrow
  const minutesUntilMidnight = (24 * 60) - currentTimeInMinutes;
  const minutesFromMidnightToMorning = 8 * 60; // 8 AM
  const totalMinutes = minutesUntilMidnight + minutesFromMidnightToMorning;
  const hoursUntil = Math.floor(totalMinutes / 60);
  const minutesUntil = totalMinutes % 60;
  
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
