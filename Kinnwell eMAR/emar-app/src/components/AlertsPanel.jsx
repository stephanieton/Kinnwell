import React, { useState, useEffect } from 'react';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { getCurrentShift, getNextShift, getShiftLabel } from '../utils/shiftUtils';
import { generateAlerts, ALERT_TYPES } from '../utils/alertHelpers';

export default function AlertsPanel({ scheduleData }) {
  const [currentShift, setCurrentShift] = useState(getCurrentShift());
  const [nextShift, setNextShift] = useState(getNextShift());
  const [alerts, setAlerts] = useState([]);

  // Generate alerts from scheduleData
  useEffect(() => {
    if (scheduleData) {
      const generatedAlerts = generateAlerts(scheduleData);
      setAlerts(generatedAlerts);
    }
  }, [scheduleData]);

  // Updates shift info every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentShift(getCurrentShift());
      setNextShift(getNextShift());
      
      // Regenerate alerts every minute
      if (scheduleData) {
        const generatedAlerts = generateAlerts(scheduleData);
        setAlerts(generatedAlerts);
      }
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, [scheduleData]);

  const currentShiftLabel = getShiftLabel(currentShift);

  // Checks if we're currently in an active shift window
  const isInActiveShift = () => {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    
    // Check if current time falls within any shift window
    // Morning: 8:00 AM - 10:00 AM
    if (hours >= 8 && (hours < 10 || (hours === 10 && minutes === 0))) {
      return true;
    }
    // Lunch: 12:00 PM - 2:00 PM
    if (hours >= 12 && (hours < 14 || (hours === 14 && minutes === 0))) {
      return true;
    }
    // Evening: 5:00 PM - 7:00 PM
    if (hours >= 17 && (hours < 19 || (hours === 19 && minutes === 0))) {
      return true;
    }
    // Bedtime: 9:00 PM - 11:00 PM
    if (hours >= 21 && (hours < 23 || (hours === 23 && minutes === 0))) {
      return true;
    }
    // Nocturnal: 11:00 PM - 7:00 AM (crosses midnight)
    if (hours >= 23 || hours < 7) {
      return true;
    }
    
    return false;
  };

  // Get icon based on alert type
  const getAlertIcon = (type) => {
    switch (type) {
      case ALERT_TYPES.ERROR.type:
        return <AlertCircle className={`w-4 h-4 ${ALERT_TYPES.ERROR.iconColor} mr-2`} />;
      case ALERT_TYPES.WARNING.type:
        return <AlertTriangle className={`w-4 h-4 ${ALERT_TYPES.WARNING.iconColor} mr-2`} />;
      case ALERT_TYPES.INFO.type:
        return <Info className={`w-4 h-4 ${ALERT_TYPES.INFO.iconColor} mr-2`} />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400 mr-2" />;
    }
  };

  // Handle alert action click
  const handleAlertAction = (alert) => {
    console.log('Alert action triggered:', alert.action, alert.data);
    
    // TODO: Implement navigation/actions based on alert.action
    switch (alert.action) {
      case 'navigate-missed':
        // Navigate to missed medications view
        console.log('Navigate to missed medications');
        break;
      case 'navigate-overdue':
        // Navigate to overdue medications
        console.log('Navigate to overdue medications');
        break;
      case 'reorder-medications':
        // Open reorder modal or navigate to reorder page
        console.log('Reorder medications:', alert.data.medications);
        break;
      case 'navigate-pending':
        // Navigate to pending residents in current shift
        console.log('Navigate to pending residents');
        break;
      case 'view-special-instructions':
        // Show special instructions
        console.log('View special instructions');
        break;
      case 'navigate-vitals':
        // Navigate to vitals check list
        console.log('Navigate to vitals check');
        break;
      default:
        console.log('Unknown action:', alert.action);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
      <div className="mb-10">
        {isInActiveShift() ? (
          <p className="text-lg font-bold text-[#1B2B3A] mb-2">
            {currentShift} is active from {currentShiftLabel}
          </p>
        ) : (
          <p className="text-lg font-bold text-[#1B2B3A] mb-2">
            No active med pass at this time
          </p>
        )}
        <p className="text-medium font-normal text-[#1B2B3A]">
          Next med pass: {nextShift.name} round in {nextShift.timeUntil}
        </p>
      </div>

      <div>
        <h3 className="text-lg font-bold text-[#1B2B3A] mb-2">Alerts</h3>
        
        {alerts.length === 0 ? (
          <div className="text-sm text-gray-500 italic">
            No alerts - all systems normal
          </div>
        ) : (
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center text-base font-normal text-[#1B2B3A]"
              >
                {getAlertIcon(alert.type)}
                <span>{alert.message}</span>
                {alert.actionLabel && (
                  <button
                    onClick={() => handleAlertAction(alert)}
                    className="ml-2 text-sky-600 hover:text-sky-700 underline hover:no-underline font-medium cursor-pointer"
                  >
                    {alert.actionLabel}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}