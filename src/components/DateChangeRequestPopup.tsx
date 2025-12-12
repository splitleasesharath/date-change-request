import React, { useState, useCallback } from 'react';
import { X } from 'lucide-react';
import { DateChangeRequestPopupProps, RequestType } from '../types';
import { useDateChangeRequest } from '../hooks/useDateChangeRequest';
import Calendar from './Calendar';
import RequestTypeSelector from './RequestTypeSelector';
import RequestDetails from './RequestDetails';
import RequestManagement from './RequestManagement';
import SuccessMessage from './SuccessMessage';
import ReputationScore from './ReputationScore';
import ThrottlingWarning from './ThrottlingWarning';

export const DateChangeRequestPopup: React.FC<DateChangeRequestPopupProps> = ({
  lease,
  currentUser,
  isOpen,
  onClose,
  onRequestCreated,
  onRequestAccepted,
  onRequestDeclined,
  requestToManage: initialRequestToManage,
}) => {
  const {
    state,
    actions,
    computed,
    warnings,
  } = useDateChangeRequest({
    lease,
    currentUser,
    requestToManage: initialRequestToManage,
    onRequestCreated,
    onRequestAccepted,
    onRequestDeclined,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [warningAcknowledged, setWarningAcknowledged] = useState(false);

  const handleClose = useCallback(() => {
    actions.resetState();
    onClose();
  }, [actions, onClose]);

  const handleDateSelect = useCallback((date: Date) => {
    const { selectedRequestType, dateToRemove } = state;

    if (selectedRequestType === 'adding') {
      actions.setDateToAdd(date);
    } else if (selectedRequestType === 'removing') {
      actions.setDateToRemove(date);
    } else if (selectedRequestType === 'swapping') {
      if (!dateToRemove) {
        actions.setDateToRemove(date);
      } else {
        actions.setDateToAdd(date);
      }
    }
  }, [state.selectedRequestType, state.dateToRemove, actions]);

  const handleRequestTypeChange = useCallback((type: RequestType) => {
    actions.setSelectedRequestType(type);
    actions.setDateToAdd(null);
    actions.setDateToRemove(null);
  }, [actions]);

  const handleSubmit = useCallback(async () => {
    if (computed.shouldShowWarning2) {
      return;
    }

    if (computed.shouldShowWarning1 && !warningAcknowledged) {
      return;
    }

    setIsSubmitting(true);
    await actions.createRequest();
    setIsSubmitting(false);
  }, [computed.shouldShowWarning1, computed.shouldShowWarning2, warningAcknowledged, actions]);

  const handleWarning1Continue = useCallback(() => {
    setWarningAcknowledged(true);
    actions.closeWarning();
  }, [actions]);

  const handleBackToCalendar = useCallback(() => {
    actions.resetState();
  }, [actions]);

  if (!isOpen) return null;

  // Determine which view to show
  const showRequestManagement = state.requestToManage !== null;
  const showSuccessMessage = state.isRequestCreated && state.requestCreated !== null;
  const showReputation = state.section === 'reputation';
  const showCalendarView = !showRequestManagement && !showSuccessMessage && !showReputation;

  return (
    <div className="dcr-overlay" onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div className="dcr-popup">
        {/* Warning Modals */}
        {warnings.showWarning1 && !warningAcknowledged && (
          <ThrottlingWarning
            type="warning1"
            pendingCount={computed.pendingRequestCount}
            onClose={actions.closeWarning}
            onContinue={handleWarning1Continue}
          />
        )}

        {warnings.showWarning2 && (
          <ThrottlingWarning
            type="warning2"
            pendingCount={computed.pendingRequestCount}
            onClose={actions.closeWarning}
          />
        )}

        {/* Request Management View */}
        {showRequestManagement && state.requestToManage && (
          <RequestManagement
            request={state.requestToManage}
            currentUser={currentUser}
            onAccept={actions.acceptRequest}
            onDecline={actions.declineRequest}
            onClose={handleClose}
          />
        )}

        {/* Success Message View */}
        {showSuccessMessage && state.requestCreated && (
          <SuccessMessage
            request={state.requestCreated}
            onClose={handleClose}
            onBackToCalendar={handleBackToCalendar}
          />
        )}

        {/* Reputation Score View */}
        {showReputation && (
          <ReputationScore
            lease={lease}
            currentUser={currentUser}
            onClose={() => actions.setSection('calendar')}
          />
        )}

        {/* Calendar View (Default) */}
        {showCalendarView && (
          <>
            <div className="dcr-header">
              <h1 className="dcr-title">Request Changes</h1>
              <button className="dcr-close-btn" onClick={handleClose} aria-label="Close">
                <X size={24} />
              </button>
            </div>

            <div className="dcr-content">
              <div className="dcr-left-panel">
                <p className="dcr-subtitle">
                  Request to add, remove, or swap dates in your lease agreement.
                </p>

                <RequestTypeSelector
                  selectedType={state.selectedRequestType}
                  onTypeSelect={handleRequestTypeChange}
                />

                <Calendar
                  lease={lease}
                  currentDate={state.calendarStartDate}
                  dateToAdd={state.dateToAdd}
                  dateToRemove={state.dateToRemove}
                  selectedRequestType={state.selectedRequestType}
                  pendingRequests={computed.filteredRequests}
                  onDateSelect={handleDateSelect}
                  onMonthChange={actions.setCalendarStartDate}
                />
              </div>

              <div className="dcr-right-panel">
                <RequestDetails
                  requestType={state.selectedRequestType}
                  dateToAdd={state.dateToAdd}
                  dateToRemove={state.dateToRemove}
                  message={state.message}
                  priceOfRequest={state.priceOfRequest}
                  percentageOfNewNightlyRate={state.percentageOfNewNightlyRate}
                  baseNightlyPrice={computed.baseNightlyPrice}
                  onMessageChange={actions.setMessage}
                  onPercentageChange={actions.setPercentage}
                  onSubmit={handleSubmit}
                  canSubmit={computed.canCreateRequest}
                  isSubmitting={isSubmitting}
                />
              </div>
            </div>

            <div className="dcr-nav">
              <div>
                {computed.pendingRequestCount > 0 && (
                  <span style={{ fontSize: '12px', color: '#777' }}>
                    {computed.pendingRequestCount} pending request{computed.pendingRequestCount !== 1 ? 's' : ''}
                  </span>
                )}
              </div>
              <button
                className="dcr-nav-link"
                onClick={() => actions.setSection('reputation')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                View {computed.isHost ? 'Host' : 'Guest'} Score
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default DateChangeRequestPopup;
