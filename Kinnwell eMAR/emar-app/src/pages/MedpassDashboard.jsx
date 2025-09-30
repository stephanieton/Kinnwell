import React from 'react';
import HeaderBar from '../components/HeaderBar.jsx';
import MedpassProgress from '../components/MedpassProgress.jsx';
import AlertsPanel from '../components/AlertsPanel.jsx';
import ResidentsTable from '../components/ResidentsTable.jsx';

const mockResidents = [
  {
    id: 1,
    name: 'Rose Anderson',
    room: '103',
    time: '9:00 AM',
    medication: 'ATORVASTATIN (5mg)',
    status: 'pending',
    photo: '/api/placeholder/60/60',
    specialInstructions: true
  },
  {
    id: 2,
    name: 'Howard Becker',
    room: '105',
    time: '8:00 AM',
    medication: 'ATORVASTATIN (5mg)',
    status: 'completed',
    photo: '/api/placeholder/60/60',
    specialInstructions: false
  }
];

export default function MedpassDashboard() {
  return (
    <div>
      <HeaderBar />

      <div className="px-6 py-6">
        {/* Top row: progress + alerts */}
        <div className="dashboard-row">
          <div className="col-span-6">
            <div className="card-container dashboard-card">
              <MedpassProgress />
            </div>
          </div>
          <div className="col-span-6">
            <div className="card-container dashboard-card">
              <AlertsPanel />
            </div>
          </div>
        </div>

        {/* Residents list */}
        <div className="card-container">
          <ResidentsTable residents={mockResidents} />
        </div>
      </div>
    </div>
  );
}
