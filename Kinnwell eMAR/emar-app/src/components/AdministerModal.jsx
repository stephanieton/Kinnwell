// src/components/AdministerModal.jsx

import React, { useState } from 'react';

export default function AdministerModal({ medication, residentName, onAdminister, onNoPass, onClose }) {
  const [bloodPressure, setBloodPressure] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdminister(medication.medicationId, { bloodPressure }, notes);
  };

  const handleNoPassClick = () => {
    onNoPass(medication.medicationId, notes || 'No reason provided');
  };

  return (
    <div 
      className="fixed inset-0 flex items-start justify-center z-50 p-4 pt-20"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        <style jsx>{`
          div::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="px-8 py-6 border-b border-gray-200 pr-16">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-[#1B2B3A]">
                  {medication.medicationName} {medication.medicationDosage}
                </h2>
                {!medication.isPRN && (
                  <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-700 text-sm font-semibold rounded-full">
                    Overdue
                  </span>
                )}
              </div>
              <span className="text-xl font-bold text-[#1B2B3A] ml-4">
                {medication.medicationScheduledTime}
              </span>
            </div>
            <p className="text-[#1B2B3A] text-base mt-4">
              {medication.medicationInstructions || 'Take one tablet daily.'}
            </p>
          </div>

          {/* Form Fields */}
          <div className="px-8 py-6 space-y-6">
            {/* Administering To */}
            <div>
              <label className="block text-[#1B2B3A] font-bold mb-2">
                Administering to: <span className="text-red-600 font-bold">Required</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={residentName}
                  disabled
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl bg-gray-50 text-[#1B2B3A] cursor-not-allowed"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Blood Pressure */}
            <div>
              <label className="block text-[#1B2B3A] font-bold mb-2">
                Blood Pressure <span className="text-red-600 font-bold">Required</span>
              </label>
              <input
                type="text"
                value={bloodPressure}
                onChange={(e) => setBloodPressure(e.target.value)}
                placeholder="filler"
                required
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-[#1B2B3A] placeholder-gray-400 focus:outline-none focus:border-[#1B2B3A]"
              />
            </div>

            {/* Optional Notes */}
            <div>
              <label className="block text-[#1B2B3A] font-bold mb-2">
                Optional Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-[#1B2B3A] placeholder-gray-400 focus:outline-none focus:border-[#1B2B3A] resize-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="px-8 py-6 flex items-center justify-end gap-4">
            <button
              type="button"
              onClick={handleNoPassClick}
              className="px-8 py-3 bg-gray-500 hover:bg-gray-600 text-white font-bold rounded-xl transition-colors"
            >
              No Pass
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl transition-colors"
            >
              Administer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}