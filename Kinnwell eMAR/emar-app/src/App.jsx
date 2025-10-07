import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import MedpassDashboard from './pages/MedpassDashboard';
import ResidentDetail from './pages/ResidentDetail';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MedpassDashboard />} />
      <Route path="/resident/:id" element={<ResidentDetail />} />
    </Routes>
  );
}
