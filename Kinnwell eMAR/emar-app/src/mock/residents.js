// src/mock/residents.js
// Temporary placeholder data – replace with API response later

export const residents = [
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
    scheduled: [
      {
        id: 'm1',
        name: 'ATORVASTATIN',
        dose: '5mg | 1 tab',
        time: 'Daily, 9:00 AM',
        instructions: 'Last given: 9:04 AM'
      },
      {
        id: 'm2',
        name: 'METFORMIN',
        dose: '500mg | 1 tab',
        time: 'Daily, 8:00 AM',
        instructions: 'Last given: 8:04 AM'
      }
    ],
    prn: [
      {
        id: 'p1',
        name: 'TYLENOL',
        dose: '650mg | 2 tabs',
        time: 'As needed for pain',
        instructions: 'Last given: Yesterday 3:00 PM'
      }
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
    scheduled: [],
    prn: []
  }
];
