import React, { useState, useEffect } from 'react';
import HeaderBar from '../components/HeaderBar.jsx';
import MedpassProgress from '../components/MedpassProgress.jsx';
import AlertsPanel from '../components/AlertsPanel.jsx';
import ResidentsTable from '../components/ResidentsTable.jsx';
import { medpassService } from '../services/medpassService.js';
import * as scheduleHelpers from '../utils/scheduleHelpers.js';

export default function MedpassDashboard() {
  const [scheduleData, setScheduleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Single API call to get all schedule data
        const data = await medpassService.getScheduleData();
        setScheduleData(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div>
        <HeaderBar />
        <div className="px-6 py-6 text-center">
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <HeaderBar />
        <div className="px-6 py-6 text-center text-red-600">
          <p>Error loading dashboard: {error}</p>
        </div>
      </div>
    );
  }

  // Derive data from scheduleData using helper functions
  const shifts = scheduleHelpers.getShiftsArray(scheduleData);
  const allResidents = scheduleHelpers.getAllResidents(scheduleData);

  return (
    <div>
      <HeaderBar />
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <MedpassProgress shifts={shifts} />
          <AlertsPanel scheduleData={scheduleData} />
        </div>
        <ResidentsTable 
          scheduleData={scheduleData}
          residents={allResidents}
        />
      </div>
    </div>
  );
}