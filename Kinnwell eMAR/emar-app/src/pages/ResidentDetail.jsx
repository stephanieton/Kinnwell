// src/pages/ResidentDetailPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { medpassService } from '../services/medpassService';
import * as scheduleHelpers from '../utils/scheduleHelpers';
import AdministerModal from '../components/AdministerModal';

export default function ResidentDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [residentData, setResidentData] = useState(null);
  const [scheduleData, setScheduleData] = useState(null);
  const [prnMedications, setPrnMedications] = useState([]);
  const [activeTab, setActiveTab] = useState('scheduled');
  const [loading, setLoading] = useState(true);
  const [showAdministerModal, setShowAdministerModal] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState(null);

  useEffect(() => {
    const fetchResident = async () => {
      try {
        setLoading(true);
        
        // Fetch schedule data
        const data = await medpassService.getScheduleData();
        setScheduleData(data);
        
        // Find resident in schedule
        const found = scheduleHelpers.findResidentById(data, id);
        
        if (found) {
          setResidentData(found);
          
          // Fetch PRN medications
          const prn = await medpassService.getPRNMedications(found.resident.residentId);
          setPrnMedications(prn);
        } else {
          console.error('Resident not found');
          navigate('/');
        }
      } catch (error) {
        console.error('Error fetching resident:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchResident();
  }, [id, navigate]);

  const handleMedicationClick = (med) => {
    if (!med.isMedicationCompleted) {
      setSelectedMedication(med);
      setShowAdministerModal(true);
    }
  };

  const handleAdminister = async (medId, vitals, notes) => {
    try {
      await medpassService.administerMedication(residentData.resident.residentId, medId, {
        vitals,
        notes
      });
      
      // Close modal
      setShowAdministerModal(false);
      setSelectedMedication(null);
      
      // Refresh data to show updated status
      const data = await medpassService.getScheduleData();
      setScheduleData(data);
      
      const found = scheduleHelpers.findResidentById(data, id);
      if (found) {
        setResidentData(found);
        
        // Refresh PRN medications if on PRN tab
        if (activeTab === 'prn') {
          const prn = await medpassService.getPRNMedications(found.resident.residentId);
          setPrnMedications(prn);
        }
      }
      
      console.log('Medication administered successfully');
    } catch (error) {
      console.error('Error administering medication:', error);
    }
  };

  const handleNoPass = async (medId, reason) => {
    try {
      await medpassService.noPassMedication(residentData.resident.residentId, medId, { reason });
      
      // Close modal
      setShowAdministerModal(false);
      setSelectedMedication(null);
      
      // Refresh data to show updated status
      const data = await medpassService.getScheduleData();
      setScheduleData(data);
      
      const found = scheduleHelpers.findResidentById(data, id);
      if (found) {
        setResidentData(found);
        
        // Refresh PRN medications if on PRN tab
        if (activeTab === 'prn') {
          const prn = await medpassService.getPRNMedications(found.resident.residentId);
          setPrnMedications(prn);
        }
      }
      
      console.log('Medication marked as no pass');
    } catch (error) {
      console.error('Error marking no pass:', error);
    }
  };

  if (loading || !residentData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <p>Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  const { resident, shift, shiftInfo } = residentData;
  const scheduledMeds = resident.medicationsForShift.filter(m => !m.isPRN);
  const displayMeds = activeTab === 'scheduled' ? scheduledMeds : prnMedications;
  
  // Get navigation info
  const allShiftResidents = scheduleData.scheduleByShift[shift]?.residentsInShift || [];
  const currentIndex = allShiftResidents.findIndex(r => r.residentId === resident.residentId);
  const position = scheduleHelpers.getResidentPosition(scheduleData, resident.residentId, shift);
  
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < allShiftResidents.length - 1;
  const previousResident = hasPrevious ? allShiftResidents[currentIndex - 1] : null;
  const nextResident = hasNext ? allShiftResidents[currentIndex + 1] : null;
  
  // Only show navigation if there's more than one resident
  const showNavigation = allShiftResidents.length > 1;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-gray-500 hover:text-[#1B2B3A] transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back to Medpass</span>
          </button>
        </div>
      </div>

      {/* Info Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-base font-medium text-[#1B2B3A]">{resident.residentFacility}</span>
            <span className="text-base font-medium text-[#1B2B3A]">{shiftInfo.name}: {shiftInfo.timeRange}</span>
            <div className="text-base font-medium text-[#1B2B3A] flex items-center gap-3">
              {showNavigation && (
                <div className="flex items-center gap-2">
                  {/* Previous Button */}
                  {hasPrevious && (
                    <button 
                      onClick={() => navigate(`/resident/${previousResident.residentId}`)}
                      className="flex items-center gap-1 text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-2 py-1 rounded transition-colors"
                      title={`Previous: ${previousResident.residentName}, Room ${previousResident.residentRoom}`}
                    >
                      <ChevronLeft size={16} />
                    </button>
                  )}
                  
                  {/* Position Text - MOVED INSIDE */}
                  <span>Resident {position.position} out of {position.total}</span>
                  
                  {/* Next Button */}
                  {hasNext && (
                    <button 
                      onClick={() => navigate(`/resident/${nextResident.residentId}`)}
                      className="flex items-center gap-1 text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-2 py-1 rounded transition-colors"
                      title={`Next: ${nextResident.residentName}, Room ${nextResident.residentRoom}`}
                    >
                      <ChevronRight size={16} />
                    </button>
                  )}
                </div>
              )}
              
              {/* Show position when only 1 resident */}
              {!showNavigation && (
                <span>Resident {position.position} out of {position.total}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-3 gap-6">
          {/* Left Column - Resident Info */}
          <div className="col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-6">
              <h2 className="text-xl font-bold text-[#1B2B3A] mb-4">{resident.residentName}</h2>
              
              {/* Smaller photo */}
              <div className="w-3/4 aspect-[3/4] rounded-xl bg-gray-200 mb-4 flex items-center justify-center mx-auto">
                <span className="text-gray-400 text-xs">Photo</span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-600">DOB</span>
                  <span className="font-medium text-[#1B2B3A]">{resident.residentBirthDate}</span>
                </div>

                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-600">Age</span>
                  <span className="font-medium text-[#1B2B3A]">{resident.residentAge}</span>
                </div>

                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-gray-600">Room:</span>
                  <span className="font-medium text-[#1B2B3A]">{resident.residentRoom}</span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-bold text-[#1B2B3A] mb-2">Diagnoses</h3>
                <p className="text-sm text-gray-600">
                  {Array.isArray(resident.residentDiagnoses) ? resident.residentDiagnoses.join(', ') : resident.residentDiagnoses}
                </p>
              </div>

              <div className="mt-4">
                <h3 className="font-bold text-[#1B2B3A] mb-2">Dietary Restrictions</h3>
                <p className="text-sm text-gray-600">{resident.residentDiet || 'None'}</p>
              </div>

              <div className="mt-4">
                <h3 className="font-bold text-[#1B2B3A] mb-2">Special notes</h3>
                <p className="text-sm text-gray-600">{resident.residentNotes || 'None'}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Medications */}
          <div className="col-span-2">
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-[#1B2B3A]">Medications</h2>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('scheduled')}
                  className={`px-6 py-3 font-medium text-sm transition-colors ${
                    activeTab === 'scheduled'
                      ? 'text-[#1B2B3A] border-b-2 border-[#1B2B3A]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Scheduled
                </button>
                <button
                  onClick={() => setActiveTab('prn')}
                  className={`px-6 py-3 font-medium text-sm transition-colors ${
                    activeTab === 'prn'
                      ? 'text-[#1B2B3A] border-b-2 border-[#1B2B3A]'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  PRN
                </button>
              </div>

              {/* Medications List */}
              <div className="p-6 space-y-4">
                {displayMeds.length === 0 ? (
                  <div className="text-center py-8 text-gray-500">
                    No {activeTab} medications
                  </div>
                ) : (
                  displayMeds.map((med) => (
                    <div
                      key={med.medicationId}
                      onClick={() => handleMedicationClick(med)}
                      className={`border-2 rounded-xl p-4 transition-all ${
                        med.isMedicationCompleted 
                          ? 'border-green-200 bg-green-50' 
                          : 'border-gray-200 hover:border-gray-300 hover:shadow-md cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-baseline gap-3 mb-2">
                            <h3 className="text-base font-bold text-[#1B2B3A]">
                              {med.medicationName}
                            </h3>
                            <span className="text-sm text-gray-600">{med.medicationDosage}</span>
                            <span className="text-sm text-gray-500">|</span>
                            <span className="text-sm text-gray-600">{med.medicationForm}</span>
                            {med.isMedicationCompleted ? (
                              <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded">
                                Administered
                              </span>
                            ) : !med.isPRN && (
                              <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-semibold rounded">
                                Unadministered
                              </span>
                            )}
                          </div>

                          <div className="space-y-1 text-sm">
                            <div className="flex gap-2">
                              <span className="text-gray-600">{med.medicationScheduledTime}</span>
                            </div>
                            {med.medicationCompletedTime && (
                              <div className="text-gray-500">
                                Last given: {med.medicationCompletedTime}
                              </div>
                            )}
                          </div>

                          {med.medicationInstructions && (
                            <div className="mt-2">
                              <span className="text-sm font-medium text-gray-700">
                                Instructions:
                              </span>
                              <p className="text-sm text-gray-600">{med.medicationInstructions}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Administration Modal */}
      {showAdministerModal && selectedMedication && (
        <AdministerModal
          medication={selectedMedication}
          residentName={resident.residentName}
          onAdminister={handleAdminister}
          onNoPass={handleNoPass}
          onClose={() => {
            setShowAdministerModal(false);
            setSelectedMedication(null);
          }}
        />
      )}
    </div>
  );
}