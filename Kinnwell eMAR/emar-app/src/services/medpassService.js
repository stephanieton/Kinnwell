// src/services/medpassService.js
import { mockScheduleData, mockPRNMedications, mockAlerts } from '../mock/residents';
import { processScheduleDataResets } from './medicationResetService';

export const medpassService = {
  getScheduleData: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    console.log('🔵 getScheduleData called - checking for resets');
    
    // Process resets before returning data
    // This checks all medications and resets them if needed based on frequency
    // NOTE: This mutates mockScheduleData to preserve administration changes
    processScheduleDataResets(mockScheduleData);
    
    console.log('🔵 getScheduleData returning data');
    return mockScheduleData;
  },

  getPRNMedications: async (residentId) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockPRNMedications[residentId] || [];
  },

  getAlerts: async () => {
    await new Promise(resolve => setTimeout(resolve, 100));
    return mockAlerts;
  },

  administerMedication: async (residentId, medicationId, data) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    console.log('🔵 administerMedication called:', { residentId, medicationId });
    
    // Find the medication and update it
    const scheduleData = mockScheduleData;
    let medicationUpdated = false;
    
    // Search through all shifts to find the medication
    Object.keys(scheduleData.scheduleByShift).forEach(shiftKey => {
      const shift = scheduleData.scheduleByShift[shiftKey];
      const resident = shift.residentsInShift.find(r => r.residentId === residentId);
      
      if (resident) {
        const medication = resident.medicationsForShift.find(m => m.medicationId === medicationId);
        
        if (medication) {
          console.log('🔵 BEFORE update:', {
            name: medication.medicationName,
            completed: medication.isMedicationCompleted,
            lastDate: medication.medicationLastAdministeredDate
          });
          
          // Get current date and time
          const now = new Date();
          const currentDate = now.toISOString().split('T')[0]; // YYYY-MM-DD format
          const currentTime = now.toLocaleString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            hour: 'numeric', 
            minute: '2-digit', 
            hour12: true 
          }); // Format: "Nov 18, 9:15 AM"
          
          // Update medication status
          medication.isMedicationCompleted = true;
          medication.isMedicationMissed = false;
          medication.medicationCompletedTime = currentTime;
          medication.medicationLastAdministeredDate = currentDate;
          
          console.log('🟢 AFTER update:', {
            name: medication.medicationName,
            completed: medication.isMedicationCompleted,
            lastDate: medication.medicationLastAdministeredDate,
            time: currentTime
          });
          
          medicationUpdated = true;
          
          console.log(`✅ Administered: ${medication.medicationName} to ${resident.residentName}`);
          console.log(`   Time: ${currentTime}`);
          console.log(`   Date: ${currentDate}`);
        }
      }
    });
    
    // Also check PRN medications
    if (!medicationUpdated && mockPRNMedications[residentId]) {
      const prnMed = mockPRNMedications[residentId].find(m => m.medicationId === medicationId);
      if (prnMed) {
        const now = new Date();
        const currentDate = now.toISOString().split('T')[0];
        const currentTime = now.toLocaleString('en-US', { 
          month: 'short', 
          day: 'numeric', 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true 
        });
        
        prnMed.isMedicationCompleted = true;
        prnMed.medicationCompletedTime = currentTime;
        prnMed.medicationLastAdministeredDate = currentDate;
        
        console.log(`✅ Administered PRN: ${prnMed.medicationName}`);
      }
    }
    
    console.log('🔵 administerMedication complete, returning success');
    return { success: true };
  },

  noPassMedication: async (residentId, medicationId, data) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Find and mark as missed
    const scheduleData = mockScheduleData;
    let medicationUpdated = false;
    
    Object.keys(scheduleData.scheduleByShift).forEach(shiftKey => {
      const shift = scheduleData.scheduleByShift[shiftKey];
      const resident = shift.residentsInShift.find(r => r.residentId === residentId);
      
      if (resident) {
        const medication = resident.medicationsForShift.find(m => m.medicationId === medicationId);
        
        if (medication) {
          medication.isMedicationMissed = true;
          medication.isMedicationCompleted = false;
          
          medicationUpdated = true;
          
          console.log(`❌ No Pass: ${medication.medicationName} for ${resident.residentName}`);
          console.log(`   Reason: ${data?.reason || 'Not specified'}`);
        }
      }
    });
    
    // Also check PRN medications
    if (!medicationUpdated && mockPRNMedications[residentId]) {
      const prnMed = mockPRNMedications[residentId].find(m => m.medicationId === medicationId);
      if (prnMed) {
        prnMed.isMedicationMissed = true;
        prnMed.isMedicationCompleted = false;
        
        console.log(`❌ No Pass PRN: ${prnMed.medicationName}`);
      }
    }
    
    return { success: true };
  }
};