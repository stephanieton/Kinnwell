import { mockShifts, mockResidents, mockMedications, mockAlerts } from '../mock/residents.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';
const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA === 'true'; // from .env

// Optional: log for debugging
console.log("API_BASE_URL:", API_BASE_URL);
console.log("USE_MOCK_DATA:", USE_MOCK_DATA);


export const medpassService = {
  async getShifts() {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockShifts;
    }
    
    const response = await fetch(`${API_BASE_URL}/shifts`);
    if (!response.ok) throw new Error('Failed to fetch shifts');
    return response.json();
  },

  async getResidents(shiftName = 'Morning') {
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockResidents;
    }
    
    const response = await fetch(`${API_BASE_URL}/residents?shift=${shiftName}`);
    if (!response.ok) throw new Error('Failed to fetch residents');
    return response.json();
  },

  async getMedications(residentId) {
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockMedications[residentId] || { scheduled: [], prn: [] };
    }
    
    const response = await fetch(`${API_BASE_URL}/residents/${residentId}/medications`);
    if (!response.ok) throw new Error('Failed to fetch medications');
    return response.json();
  },

  async getAlerts() {
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      return mockAlerts;
    }
    
    const response = await fetch(`${API_BASE_URL}/alerts`);
    if (!response.ok) throw new Error('Failed to fetch alerts');
    return response.json();
  },

  async administerMedication(residentId, medicationName, status = 'administered') {
    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 300));
      console.log(`Mock: Administering ${medicationName} to resident ${residentId} - Status: ${status}`);
      return { success: true };
    }
    
    const response = await fetch(`${API_BASE_URL}/medications/administer`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ residentId, medicationName, status })
    });
    if (!response.ok) throw new Error('Failed to administer medication');
    return response.json();
  }
};