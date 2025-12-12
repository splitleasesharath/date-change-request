import React, { useState } from 'react';
import { X, Clock, User } from 'lucide-react';
import { DateChangeRequest, User as UserType } from '../types';
import { formatDate } from '../utils/dateUtils';

interface RequestManagementProps {
  request: DateChangeRequest;
  currentUser: UserType;
  onAccept: () => void;
  onDecline: (message?: string) => void;
  onClose: () => void;
}

export const RequestManagement: React.FC<RequestManagementProps> = ({
  request,
  currentUser,
  onAccept,
  onDecline,
  onClose,
}) => {
  const [responseMessage, setResponseMessage] = useState('');
  const [isAccepting, setIsAccepting] = useState(false);
  const [isDeclining, setIsDeclining] = useState(false);

  const isReceiver = currentUser.id === request.requestReceiver.id;

  const handleAccept = async () => {
    setIsAccepting(true);
    await onAccept();
    setIsAccepting(false);
  };

  const handleDecline = async () => {
    setIsDeclining(true);
    await onDecline(responseMessage);
    setIsDeclining(false);
  };

  const getRequestTypeBadgeClass = () => {
    return `dcr-request-type-badge ${request.typeOfRequest}`;
  };

  const getStatusBadgeClass = () => {
    return `dcr-status-badge ${request.requestStatus.replace(/ /g, '_')}`;
  };

  const getRequestTypeLabel = () => {
    switch (request.typeOfRequest) {
      case 'adding':
        return 'Adding Date';
      case 'removing':
        return 'Removing Date';
      case 'swapping':
        return 'Swapping Dates';
      default:
        return request.typeOfRequest;
    }
  };

  const getStatusLabel = () => {
    return request.requestStatus.replace(/_/g, ' ');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="dcr-manage">
      <div className="dcr-manage-header">
        <div>
          <span className={getRequestTypeBadgeClass()}>
            {getRequestTypeLabel()}
          </span>
          <span className={getStatusBadgeClass()} style={{ marginLeft: '8px' }}>
            {getStatusLabel()}
          </span>
        </div>
        <button className="dcr-close-btn" onClick={onClose} aria-label="Close">
          <X size={24} />
        </button>
      </div>

      <div className="dcr-manage-expiry">
        <Clock size={14} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
        Expires: {formatDate(request.expirationDate)}
      </div>

      <div className="dcr-manage-user">
        <div className="dcr-manage-avatar">
          {request.requestedBy.profileImage ? (
            <img
              src={request.requestedBy.profileImage}
              alt={request.requestedBy.name}
              style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
            />
          ) : (
            getInitials(request.requestedBy.name)
          )}
        </div>
        <div>
          <div className="dcr-manage-user-name">{request.requestedBy.name}</div>
          <div className="dcr-manage-user-label">Requested by</div>
        </div>
      </div>

      <div className="dcr-manage-details">
        {request.dateAdded && (
          <div className="dcr-manage-detail">
            <div className="dcr-manage-detail-label">Date to Add</div>
            <div className="dcr-manage-detail-value">{formatDate(request.dateAdded)}</div>
          </div>
        )}
        {request.dateRemoved && (
          <div className="dcr-manage-detail">
            <div className="dcr-manage-detail-label">Date to Remove</div>
            <div className="dcr-manage-detail-value">{formatDate(request.dateRemoved)}</div>
          </div>
        )}
        {request.priceRateOfNight && (
          <div className="dcr-manage-detail">
            <div className="dcr-manage-detail-label">Price/Rate</div>
            <div className="dcr-manage-detail-value">
              ${request.priceRateOfNight.toFixed(2)}
              {request.comparedToRegularRate && (
                <span style={{ fontSize: '12px', color: '#777', marginLeft: '4px' }}>
                  ({request.comparedToRegularRate}% of regular)
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {request.messageFromRequester && (
        <div className="dcr-manage-message">
          <div className="dcr-manage-message-label">Message from {request.requestedBy.name}</div>
          <div className="dcr-manage-message-content">{request.messageFromRequester}</div>
        </div>
      )}

      {isReceiver && request.requestStatus === 'waiting_for_answer' && (
        <>
          <div className="dcr-manage-response">
            <label className="dcr-message-label">Your Response (Optional)</label>
            <textarea
              className="dcr-message-input"
              value={responseMessage}
              onChange={(e) => setResponseMessage(e.target.value)}
              placeholder="Add a message with your response..."
              rows={3}
            />
          </div>

          <div className="dcr-btn-group">
            <button
              className={`dcr-btn dcr-btn-decline ${isDeclining ? 'dcr-btn-disabled' : ''}`}
              onClick={handleDecline}
              disabled={isDeclining || isAccepting}
            >
              {isDeclining ? 'Declining...' : 'Decline Request'}
            </button>
            <button
              className={`dcr-btn dcr-btn-accept ${isAccepting ? 'dcr-btn-disabled' : ''}`}
              onClick={handleAccept}
              disabled={isDeclining || isAccepting}
            >
              {isAccepting ? 'Accepting...' : 'Accept Request'}
            </button>
          </div>
        </>
      )}

      {!isReceiver && request.requestStatus === 'waiting_for_answer' && (
        <div className="dcr-empty-state">
          <p>Waiting for response from {request.requestReceiver.name}</p>
        </div>
      )}

      {request.requestStatus !== 'waiting_for_answer' && request.answerToRequest && (
        <div className="dcr-manage-message">
          <div className="dcr-manage-message-label">Response</div>
          <div className="dcr-manage-message-content">{request.answerToRequest}</div>
        </div>
      )}
    </div>
  );
};

export default RequestManagement;
