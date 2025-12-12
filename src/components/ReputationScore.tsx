import React from 'react';
import { X, Star, TrendingUp, TrendingDown } from 'lucide-react';
import { BookingLease, User } from '../types';

interface ReputationScoreProps {
  lease: BookingLease;
  currentUser: User;
  onClose: () => void;
}

export const ReputationScore: React.FC<ReputationScoreProps> = ({
  lease,
  currentUser,
  onClose,
}) => {
  const isHost = currentUser.id === lease.host.user.id;
  const score = isHost ? lease.reputationScoreHost : lease.reputationScoreGuest;
  const label = isHost ? 'Host Score' : 'Guest Score';

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#28A745';
    if (score >= 60) return '#FFC107';
    if (score >= 40) return '#FD7E14';
    return '#DC3545';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Needs Improvement';
  };

  const getScoreIcon = (score: number) => {
    if (score >= 60) {
      return <TrendingUp size={24} color={getScoreColor(score)} />;
    }
    return <TrendingDown size={24} color={getScoreColor(score)} />;
  };

  return (
    <div className="dcr-reputation">
      <div className="dcr-reputation-header">
        <h2 className="dcr-reputation-title">{label}</h2>
        <button className="dcr-close-btn" onClick={onClose} aria-label="Close">
          <X size={24} />
        </button>
      </div>

      <div className="dcr-reputation-score" style={{ color: getScoreColor(score) }}>
        {score}
      </div>

      <div className="dcr-reputation-label">
        {getScoreIcon(score)}
        <span style={{ marginLeft: '8px' }}>{getScoreLabel(score)}</span>
      </div>

      <div style={{ marginTop: '24px', padding: '16px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '500', marginBottom: '12px' }}>
          How is this score calculated?
        </h3>
        <ul style={{ fontSize: '13px', color: '#777', lineHeight: '1.6', paddingLeft: '20px' }}>
          <li>Response time to date change requests</li>
          <li>Acceptance rate of reasonable requests</li>
          <li>Communication quality</li>
          <li>On-time responses (within 48 hours)</li>
        </ul>
      </div>

      <div style={{ marginTop: '24px', textAlign: 'center' }}>
        <p style={{ fontSize: '13px', color: '#777', marginBottom: '16px' }}>
          Your score affects your visibility and trustworthiness on the platform.
        </p>
        <button className="dcr-btn dcr-btn-primary" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ReputationScore;
