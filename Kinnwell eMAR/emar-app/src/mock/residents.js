// src/mock/residents.js
// Temporary placeholder data – replace with API response later

export const mockShifts = [
  { name: 'Morning', total: 6, completed: 1, missed: 1 },  // 1 completed (Rose), 1 missed (Howard), 1 pending (Margaret)
  { name: 'Lunch', total: 6, completed: 0, missed: 0 },
  { name: 'Evening', total: 6, completed: 0, missed: 0 },
  { name: 'Bedtime', total: 6, completed: 0, missed: 0 }
];
export const mockResidents = [
  {
    id: 1,
    name: 'Rose Anderson',
    room: '102A',
    birthDate: 'May 4, 1951',
    age: 74,
    photo: '/api/placeholder/160/160',
    diagnoses: ['Hypertension'],
    dietaryRestrictions: 'Low sodium, Diabetic diet. No dairy',
    specialNotes: 'Uses walker',
    primaryPhysician: 'Dr. Johnson',
    activeMeds: 4,
    nextDue: '9:00 PM',
    status: 'completed',
    specialInstructions: false,
    medications: [
      { time: '9:00 AM', dose: '1 tab', name: 'ATORVASTATIN (5mg)' }
    ]
  },
  {
    id: 2,
    name: 'Howard Becker',
    room: '105',
    birthDate: 'Mar 15, 1947',
    age: 82,
    photo: '/api/placeholder/160/160',
    diagnoses: ['Diabetes'],
    dietaryRestrictions: 'Diabetic diet',
    specialNotes: 'None',
    primaryPhysician: 'Dr. Smith',
    activeMeds: 2,
    nextDue: '8:00 PM',
    status: 'missed',
    specialInstructions: false,
    medications: [
      { time: '8:00 AM', dose: '1 tab', name: 'ATORVASTATIN (5mg)' }
    ]
  },
  {
    id: 3,
    name: 'Margaret Wilson',
    room: '107',
    birthDate: 'June 10, 1955',
    age: 70,
    photo: '/api/placeholder/160/160',
    diagnoses: ['Arthritis'],
    dietaryRestrictions: 'None',
    specialNotes: 'Hard of hearing',
    primaryPhysician: 'Dr. Johnson',
    activeMeds: 3,
    nextDue: '9:15 AM',
    status: 'pending',
    specialInstructions: false,
    medications: [
      { time: '9:15 AM', dose: '1 tab', name: 'LISINOPRIL (10mg)' },
      { time: '9:15 AM', dose: '2 tabs', name: 'METFORMIN (500mg)' }
    ]
  }
];

export const mockMedications = {
  1: { // resident ID 1
    scheduled: [
      {
        id: 'm1',
        name: 'ATORVASTATIN',
        dose: '5mg | 1 tab',
        time: 'Daily, 9:00 AM',
        instructions: 'Take with food. Monitor for dizziness.',
        lastGiven: 'Yesterday 9:15 AM',
        status: 'due'
      },
      {
        id: 'm2',
        name: 'METFORMIN',
        dose: '500mg | 1 tab',
        time: 'Daily, 8:00 AM',
        instructions: 'Take with breakfast. Check blood sugar.',
        lastGiven: 'Today 8:05 AM',
        status: 'given'
      }
    ],
    prn: [
      {
        id: 'p1',
        name: 'TYLENOL',
        dose: '650mg | 2 tabs',
        time: 'As needed for pain (Max 4x daily)',
        instructions: 'Do not exceed 3000mg in 24 hours.',
        lastGiven: 'Yesterday 3:00 PM',
        status: 'available'
      }
    ]
  },
  2: { // resident ID 2
    scheduled: [],
    prn: []
  }
};

export const mockAlerts = [
  {
    id: '1',
    type: 'error',
    message: '4 missed passes',
    count: 4,
    actionLabel: 'View'
  },
  {
    id: '2',
    type: 'warning',
    message: 'medication supply is running low',
    count: 4,
    actionLabel: 'Reorder'
  }
];