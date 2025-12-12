import React from 'react';
import { AlertTriangle, XCircle } from 'lucide-react';

interface ThrottlingWarningProps {
  type: 'warning1' | 'warning2';
  pendingCount: number;
  onClose: () => void;
  onContinue?: () => void;
}

export const ThrottlingWarning: React.FC<ThrottlingWarningProps> = ({
  type,
  pendingCount,
  onClose,
  onContinue,
}) => {
  const isBlocked = type === 'warning2';

  return (
    <div className="dcr-warning-overlay">
      <div className="dcr-warning-modal">
        <div
          className="dcr-warning-icon"
          style={{
            backgroundColor: isBlocked ? '#FFEBEE' : '#FFF3E0',
          }}
        >
          {isBlocked ? (
            <XCircle size={28} color="#C82333" />
          ) : (
            <AlertTriangle size={28} color="#E65100" />
          )}
        </div>

        <h3 className="dcr-warning-title">
          {isBlocked ? 'Request Limit Reached' : 'Slow Down'}
        </h3>

        <p className="dcr-warning-message">
          {isBlocked ? (
            <>
              You have <strong>{pendingCount}</strong> pending date change requests.
              You cannot create new requests until some of your existing requests
              are resolved (accepted, declined, or expired).
            </>
          ) : (
            <>
              You have <strong>{pendingCount}</strong> pending date change requests.
              Consider waiting for some of your existing requests to be resolved
              before creating more.
            </>
          )}
        </p>

        {isBlocked ? (
          <div className="dcr-btn-group" style={{ justifyContent: 'center' }}>
            <button className="dcr-btn dcr-btn-primary" onClick={onClose}>
              I Understand
            </button>
          </div>
        ) : (
          <div className="dcr-btn-group" style={{ justifyContent: 'center' }}>
            <button className="dcr-btn dcr-btn-secondary" onClick={onClose}>
              Go Back
            </button>
            <button className="dcr-btn dcr-btn-primary" onClick={onContinue}>
              Continue Anyway
            </button>
          </div>
        )}

        <p style={{ fontSize: '12px', color: '#999', marginTop: '16px' }}>
          {isBlocked
            ? 'This limit helps ensure fair usage of the platform.'
            : 'This warning won\'t be shown again for this session.'}
        </p>
      </div>
    </div>
  );
};

export default ThrottlingWarning;
