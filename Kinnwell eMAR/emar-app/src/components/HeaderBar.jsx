import React from 'react';
import { Pill } from 'lucide-react';
import profileImage from '../assets/images/green-svg/a.svg';

export default function Header() {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
         <img 
          src={profileImage} 
          alt="Logo" 
          className="w-8 h-8 rounded-sm"
        />
          <h1 className="text-xl font-bold text-[#1B2B3A]">Medpass Dashboard</h1>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-semibold text-[#1B2B3A]">Welcome, user</span>
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}