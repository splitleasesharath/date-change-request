import React from 'react';
import { Check, ArrowLeft } from 'lucide-react';
import { DateChangeRequest } from '../types';
import { formatDate } from '../utils/dateUtils';

interface SuccessMessageProps {
  request: DateChangeRequest;
  onClose: () => void;
  onBackToCalendar: () => void;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  request,
  onClose,
  onBackToCalendar,
}) => {
  const getSuccessMessage = () => {
    switch (request.typeOfRequest) {
      case 'adding':
        return `Your request to add ${formatDate(request.dateAdded!)} has been submitted successfully.`;
      case 'removing':
        return `Your request to remove ${formatDate(request.dateRemoved!)} has been submitted successfully.`;
      case 'swapping':
        return `Your request to swap ${formatDate(request.dateRemoved!)} with ${formatDate(request.dateAdded!)} has been submitted successfully.`;
      default:
        return 'Your request has been submitted successfully.';
    }
  };

  return (
    <div className="dcr-success">
      <div className="dcr-success-icon">
        <Check size={32} />
      </div>
      <h2 className="dcr-success-title">Request Processed!</h2>
      <p className="dcr-success-message">{getSuccessMessage()}</p>
      <p className="dcr-success-message" style={{ fontSize: '14px' }}>
        The other party will be notified and has 48 hours to respond.
      </p>
      <div className="dcr-btn-group" style={{ justifyContent: 'center', marginTop: '24px' }}>
        <button className="dcr-btn dcr-btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
      <div style={{ marginTop: '16px' }}>
        <button
          className="dcr-nav-link"
          onClick={onBackToCalendar}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          Back to Calendar
        </button>
      </div>
    </div>
  );
};

export default SuccessMessage;
