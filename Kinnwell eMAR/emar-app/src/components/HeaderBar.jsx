import React from 'react';
import { Pill } from 'lucide-react';

export default function Header() {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
            <Pill className="w-5 h-5 text-white" />
          </div>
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
