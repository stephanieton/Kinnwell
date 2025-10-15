import React, { useState, useEffect } from 'react';
import HeaderBar from '../components/HeaderBar.jsx';
import MedpassProgress from '../components/MedpassProgress.jsx';
import AlertsPanel from '../components/AlertsPanel.jsx';
import ResidentsTable from '../components/ResidentsTable.jsx';
import { medpassService } from '../services/medpassService.js';

export default function MedpassDashboard() {
  const [shifts, setShifts] = useState([]);
  const [residents, setResidents] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [shiftsData, residentsData, alertsData] = await Promise.all([
          medpassService.getShifts(),
          medpassService.getResidents('Morning'),
          medpassService.getAlerts()
        ]);

        setShifts(shiftsData);
        setResidents(residentsData);
        setAlerts(alertsData);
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

  return (
    <div>
      <HeaderBar />
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-6 mb-6">
          <MedpassProgress shifts={shifts} />
          <AlertsPanel alerts={alerts} residents={residents} />
        </div>
        <ResidentsTable residents={residents} />
      </div>
    </div>
  );
}