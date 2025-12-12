import React from 'react';
import { RequestType } from '../types';
import { formatDate } from '../utils/dateUtils';

interface RequestDetailsProps {
  requestType: RequestType;
  dateToAdd: Date | null;
  dateToRemove: Date | null;
  message: string;
  priceOfRequest: number;
  percentageOfNewNightlyRate: number;
  baseNightlyPrice: number;
  onMessageChange: (message: string) => void;
  onPercentageChange: (percent: number) => void;
  onSubmit: () => void;
  canSubmit: boolean;
  isSubmitting: boolean;
}

export const RequestDetails: React.FC<RequestDetailsProps> = ({
  requestType,
  dateToAdd,
  dateToRemove,
  message,
  priceOfRequest,
  percentageOfNewNightlyRate,
  baseNightlyPrice,
  onMessageChange,
  onPercentageChange,
  onSubmit,
  canSubmit,
  isSubmitting,
}) => {
  const getInstructions = () => {
    switch (requestType) {
      case 'adding':
        return 'Select an available night on the calendar to add to your lease.';
      case 'removing':
        return 'Select a lease night on the calendar to remove from your reservation.';
      case 'swapping':
        return dateToRemove
          ? 'Now select an available night to add in exchange.'
          : 'First, select a lease night to remove, then select an available night to add.';
      default:
        return 'Select a day on the calendar to request changes.';
    }
  };

  const hasSelection = requestType === 'swapping'
    ? dateToAdd !== null && dateToRemove !== null
    : requestType === 'adding'
      ? dateToAdd !== null
      : dateToRemove !== null;

  if (!hasSelection && !(requestType === 'swapping' && dateToRemove)) {
    return (
      <div className="dcr-empty-state">
        <p>{getInstructions()}</p>
      </div>
    );
  }

  return (
    <div>
      <p className="dcr-subtitle">{getInstructions()}</p>

      {dateToRemove && (
        <div className="dcr-selected-info">
          <div className="dcr-selected-label">Date to Remove</div>
          <div className="dcr-selected-date">{formatDate(dateToRemove)}</div>
        </div>
      )}

      {dateToAdd && (
        <div className="dcr-selected-info">
          <div className="dcr-selected-label">Date to Add</div>
          <div className="dcr-selected-date">{formatDate(dateToAdd)}</div>
        </div>
      )}

      {(requestType === 'adding' || (requestType === 'swapping' && dateToAdd)) && (
        <div className="dcr-price-section">
          <label className="dcr-price-label">Proposed Nightly Rate</label>
          <div className="dcr-price-value">${priceOfRequest.toFixed(2)}</div>
          <input
            type="range"
            className="dcr-price-slider"
            min={50}
            max={150}
            value={percentageOfNewNightlyRate}
            onChange={(e) => onPercentageChange(Number(e.target.value))}
          />
          <div className="dcr-price-percent">
            {percentageOfNewNightlyRate}% of regular rate (${baseNightlyPrice.toFixed(2)})
          </div>
        </div>
      )}

      <div className="dcr-message-section">
        <label className="dcr-message-label">Message (Optional)</label>
        <textarea
          className="dcr-message-input"
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          placeholder="Add a message to explain your request..."
          rows={4}
        />
      </div>

      <div className="dcr-btn-group">
        <button
          className={`dcr-btn dcr-btn-primary ${(!canSubmit || isSubmitting) ? 'dcr-btn-disabled' : ''}`}
          onClick={onSubmit}
          disabled={!canSubmit || isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
    </div>
  );
};

export default RequestDetails;
