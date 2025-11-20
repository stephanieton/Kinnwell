// src/mock/residents.js
// New clear structure for backend

// Using 'let' instead of 'const' to allow mutations
let mockScheduleData = {
  scheduleByShift: {
    morning: {
      shiftName: "Morning",
      shiftTimeRange: "8:00 AM - 10:00 AM",
      residentsInShift: [
        {
          residentId: 1,
          residentName: "Rose Anderson",
          residentRoom: "102A",
          residentAge: 74,
          residentBirthDate: "May 4, 1951",
          residentFacility: "Assisted Living",
          residentAllergies: "Allergic to nuts",
          residentDiagnoses: "Hypertension",
          residentDiet: "Low sodium, Diabetic diet. No dairy",
          residentNotes: "Uses walker",
          residentPhoto: "/api/placeholder/160/160",
          hasSpecialInstructions: false,
          needsVitalsCheck: false,
          
          medicationsForShift: [
            {
              medicationId: "m1",
              medicationName: "ATORVASTATIN",
              medicationDosage: "5mg",
              medicationForm: "1 tablet",
              medicationScheduledTime: "9:00 AM",
              medicationInstructions: "Take with food. Monitor for dizziness.",
              medicationFrequency: "daily",
              isMedicationCompleted: true,
              isMedicationMissed: false,
              medicationCompletedTime: "Yesterday 9:15 AM",
              medicationLastAdministeredDate: "2025-11-17",
              medicationDaysSupplyRemaining: 15,
              isPRN: false
            }
          ]
        },
        {
          residentId: 2,
          residentName: "Howard Becker",
          residentRoom: "105",
          residentAge: 82,
          residentBirthDate: "Mar 15, 1947",
          residentFacility: "Assisted Living",
          residentAllergies: "None",
          residentDiagnoses: "Diabetes",
          residentDiet: "Diabetic diet",
          residentNotes: "None",
          residentPhoto: "/api/placeholder/160/160",
          hasSpecialInstructions: false,
          needsVitalsCheck: true,
          
          medicationsForShift: [
            {
              medicationId: "m2",
              medicationName: "ATORVASTATIN",
              medicationDosage: "5mg",
              medicationForm: "1 tablet",
              medicationScheduledTime: "8:00 AM",
              medicationInstructions: "",
              medicationFrequency: "daily",
              isMedicationCompleted: false,
              isMedicationMissed: false,
              medicationCompletedTime: null,
              medicationLastAdministeredDate: null,
              medicationDaysSupplyRemaining: 5,
              isPRN: false
            }
          ]
        },
        {
          residentId: 3,
          residentName: "Margaret Wilson",
          residentRoom: "107",
          residentAge: 70,
          residentBirthDate: "June 10, 1955",
          residentFacility: "Assisted Living",
          residentAllergies: "None",
          residentDiagnoses: "Arthritis",
          residentDiet: "None",
          residentNotes: "Hard of hearing",
          residentPhoto: "/api/placeholder/160/160",
          hasSpecialInstructions: true,
          needsVitalsCheck: false,
          
          medicationsForShift: [
            {
              medicationId: "m3",
              medicationName: "LISINOPRIL",
              medicationDosage: "10mg",
              medicationForm: "1 tablet",
              medicationScheduledTime: "9:15 AM",
              medicationInstructions: "",
              medicationFrequency: "daily",
              isMedicationCompleted: false,
              isMedicationMissed: false,
              medicationCompletedTime: null,
              medicationLastAdministeredDate: null,
              medicationDaysSupplyRemaining: 20,
              isPRN: false
            },
            {
              medicationId: "m4",
              medicationName: "METFORMIN",
              medicationDosage: "500mg",
              medicationForm: "2 tablets",
              medicationScheduledTime: "9:15 AM",
              medicationInstructions: "Take with breakfast",
              medicationFrequency: "twice-daily",
              isMedicationCompleted: false,
              isMedicationMissed: false,
              medicationCompletedTime: null,
              medicationLastAdministeredDate: null,
              medicationDaysSupplyRemaining: 3,
              isPRN: false
            }
          ]
        }
      ]
    },
    
    lunch: {
      shiftName: "Lunch",
      shiftTimeRange: "12:00 PM - 2:00 PM",
      residentsInShift: [
        {
          residentId: 4,
          residentName: "John Smith",
          residentRoom: "201",
          residentAge: 73,
          residentBirthDate: "Jan 20, 1952",
          residentFacility: "Memory Care",
          residentAllergies: "None",
          residentDiagnoses: "Dementia",
          residentDiet: "Soft foods only",
          residentNotes: "Needs supervision",
          residentPhoto: "/api/placeholder/160/160",
          hasSpecialInstructions: true,
          needsVitalsCheck: true,
          
          medicationsForShift: [
            {
              medicationId: "m5",
              medicationName: "DONEPEZIL",
              medicationDosage: "10mg",
              medicationForm: "1 tablet",
              medicationScheduledTime: "12:00 PM",
              medicationInstructions: "Give with lunch",
              medicationFrequency: "daily",
              isMedicationCompleted: false,
              isMedicationMissed: false,
              medicationCompletedTime: null,
              medicationLastAdministeredDate: null,
              medicationDaysSupplyRemaining: 30,
              isPRN: false
            }
          ]
        },
        {
          residentId: 5,
          residentName: "Sarah Johnson",
          residentRoom: "203",
          residentAge: 76,
          residentBirthDate: "Aug 5, 1949",
          residentFacility: "Memory Care",
          residentAllergies: "None",
          residentDiagnoses: "Alzheimers",
          residentDiet: "None",
          residentNotes: "Wanderer - check location",
          residentPhoto: "/api/placeholder/160/160",
          hasSpecialInstructions: false,
          needsVitalsCheck: false,
          
          medicationsForShift: [
            {
              medicationId: "m6",
              medicationName: "ARICEPT",
              medicationDosage: "5mg",
              medicationForm: "1 tablet",
              medicationScheduledTime: "1:00 PM",
              medicationInstructions: "",
              medicationFrequency: "daily",
              isMedicationCompleted: false,
              isMedicationMissed: false,
              medicationCompletedTime: null,
              medicationLastAdministeredDate: null,
              medicationDaysSupplyRemaining: 14,
              isPRN: false
            }
          ]
        }
      ]
    },
    
    evening: {
      shiftName: "Evening",
      shiftTimeRange: "5:00 PM - 7:00 PM",
      residentsInShift: [
        {
          residentId: 6,
          residentName: "Robert Davis",
          residentRoom: "108",
          residentAge: 77,
          residentBirthDate: "Dec 12, 1948",
          residentFacility: "Assisted Living",
          residentAllergies: "None",
          residentDiagnoses: "COPD, Hypertension",
          residentDiet: "Low sodium",
          residentNotes: "Oxygen at night",
          residentPhoto: "/api/placeholder/160/160",
          hasSpecialInstructions: false,
          needsVitalsCheck: true,
          
          medicationsForShift: [
            {
              medicationId: "m7",
              medicationName: "LISINOPRIL",
              medicationDosage: "20mg",
              medicationForm: "1 tablet",
              medicationScheduledTime: "6:00 PM",
              medicationInstructions: "",
              medicationFrequency: "daily",
              isMedicationCompleted: false,
              isMedicationMissed: false,
              medicationCompletedTime: null,
              medicationLastAdministeredDate: null,
              medicationDaysSupplyRemaining: 10,
              isPRN: false
            }
          ]
        }
      ]
    },
    
    bedtime: {
      shiftName: "Bedtime",
      shiftTimeRange: "9:00 PM - 11:00 PM",
      residentsInShift: []
    },
    
    nocturnal: {
      shiftName: "Nocturnal",
      shiftTimeRange: "11:00 PM - 7:00 AM",
      residentsInShift: []
    }
  }
};

// Export the mutable mock data
export { mockScheduleData };

// PRN Medications (keep separate)
let mockPRNMedications = {
  1: [
    {
      medicationId: "p1",
      medicationName: "TYLENOL",
      medicationDosage: "650mg",
      medicationForm: "2 tablets",
      medicationScheduledTime: "As needed",
      medicationInstructions: "Do not exceed 3000mg in 24 hours.",
      medicationFrequency: "as-needed",
      isMedicationCompleted: false,
      medicationCompletedTime: "Yesterday 3:00 PM",
      medicationLastAdministeredDate: "2025-11-17",
      medicationDaysSupplyRemaining: null,
      isPRN: true
    }
  ],
  3: [
    {
      medicationId: "p2",
      medicationName: "IBUPROFEN",
      medicationDosage: "400mg",
      medicationForm: "1 tablet",
      medicationScheduledTime: "As needed",
      medicationInstructions: "Take with food.",
      medicationFrequency: "as-needed",
      isMedicationCompleted: false,
      medicationCompletedTime: "2 days ago",
      medicationLastAdministeredDate: "2025-11-16",
      medicationDaysSupplyRemaining: null,
      isPRN: true
    }
  ]
};

export { mockPRNMedications };

export const mockAlerts = [
  {
    id: '1',
    type: 'error',
    message: '1 missed pass',
    count: 1,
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