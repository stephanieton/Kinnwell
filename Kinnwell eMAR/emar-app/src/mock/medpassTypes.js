/**
 * Data structure for medication shifts
 * @typedef {Object} Shift
 * @property {string} name - Name of the shift (e.g., "Morning", "Lunch")
 * @property {number} total - Total number of residents in this shift
 * @property {number} completed - Number of residents who received all meds
 * @property {number} missed - Number of residents who missed medications
 */

/**
 * Data structure for residents
 * @typedef {Object} Resident
 * @property {number} id - Unique identifier
 * @property {string} name - Full name of resident
 * @property {string} room - Room number
 * @property {string} time - Scheduled medication time
 * @property {string} medication - Medication name and dosage
 * @property {string} status - 'pending' | 'completed' | 'missed'
 * @property {string} photo - URL to resident photo
 * @property {boolean} specialInstructions - Whether resident has special instructions
 * @property {number} age - Resident age
 * @property {string} birthDate - Date of birth
 * @property {string[]} diagnoses - Array of diagnoses
 * @property {string} dietaryRestrictions - Dietary restrictions
 * @property {string} specialNotes - Special notes
 * @property {string} primaryPhysician - Primary physician name
 */

/**
 * Data structure for medications
 * @typedef {Object} Medication
 * @property {string} name - Medication name
 * @property {string} dose - Dosage (e.g., "5mg")
 * @property {string} time - Schedule or frequency
 * @property {string} instructions - Administration instructions
 * @property {string} type - 'scheduled' | 'prn'
 * @property {string} lastGiven - Last administration time/date
 * @property {string} status - 'due' | 'given' | 'available' | 'missed'
 */

/**
 * Data structure for alerts
 * @typedef {Object} Alert
 * @property {string} id - Unique identifier
 * @property {string} type - 'error' | 'warning' | 'info'
 * @property {string} message - Alert message
 * @property {number} count - Number of items (optional)
 * @property {string} actionLabel - Label for action button (e.g., "View", "Reorder")
 * @property {function} onAction - Callback function when action is clicked
 */

export const EXAMPLE_DATA = {
  shifts: [
    { name: 'Lunch', total: 6, completed: 3, missed: 1 },
    { name: 'Morning', total: 6, completed: 0, missed: 0 },
    { name: 'Evening', total: 6, completed: 0, missed: 0 },
    { name: 'Bedtime', total: 6, completed: 0, missed: 0 }
  ],
  
  residents: [
    {
      id: 1,
      name: 'Rose Anderson',
      room: '103',
      age: 78,
      time: '9:00 AM',
      medication: 'ATORVASTATIN (5mg)',
      status: 'pending',
      photo: '/api/placeholder/60/60',
      specialInstructions: true,
      birthDate: 'May 4, 1951',
      diagnoses: ['Hypertension'],
      dietaryRestrictions: 'Low sodium, Diabetic diet',
      specialNotes: 'Uses walker',
      primaryPhysician: 'Dr. Johnson'
    }
  ],
  
  medications: {
    scheduled: [
      {
        name: 'ATORVASTATIN',
        dose: '5mg',
        time: 'Daily, 9:00 AM',
        instructions: 'Take with food. Monitor for dizziness.',
        type: 'scheduled',
        lastGiven: 'Yesterday 9:15 AM',
        status: 'due'
      }
    ],
    prn: [
      {
        name: 'TYLENOL',
        dose: '650mg',
        time: 'As needed for pain (Max 4x daily)',
        instructions: 'Do not exceed 3000mg in 24 hours.',
        type: 'prn',
        lastGiven: '2 days ago',
        status: 'available'
      }
    ]
  },
  
  alerts: [
    {
      id: '1',
      type: 'error',
      message: '4 missed passes',
      count: 4,
      actionLabel: 'View',
      onAction: () => console.log('View missed passes')
    },
    {
      id: '2',
      type: 'warning',
      message: 'medication supply is running low',
      count: 4,
      actionLabel: 'Reorder',
      onAction: () => console.log('Reorder medications')
    }
  ]
};