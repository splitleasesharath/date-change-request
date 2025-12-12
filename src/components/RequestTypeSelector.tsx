import React from 'react';
import { Plus, Minus, RefreshCw } from 'lucide-react';
import { RequestType } from '../types';

interface RequestTypeSelectorProps {
  selectedType: RequestType;
  onTypeSelect: (type: RequestType) => void;
}

export const RequestTypeSelector: React.FC<RequestTypeSelectorProps> = ({
  selectedType,
  onTypeSelect,
}) => {
  const requestTypes: { type: RequestType; label: string; icon: React.ReactNode }[] = [
    { type: 'adding', label: 'Add Dates', icon: <Plus size={16} /> },
    { type: 'removing', label: 'Remove Dates', icon: <Minus size={16} /> },
    { type: 'swapping', label: 'Swap Dates', icon: <RefreshCw size={16} /> },
  ];

  return (
    <div className="dcr-request-types">
      {requestTypes.map(({ type, label, icon }) => (
        <div
          key={type}
          className={`dcr-request-type ${selectedType === type ? 'selected' : ''}`}
          onClick={() => onTypeSelect(type)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              onTypeSelect(type);
            }
          }}
        >
          <div className="dcr-radio-circle">
            <div className="dcr-radio-inner" />
          </div>
          <span className="dcr-request-type-label">{label}</span>
        </div>
      ))}
    </div>
  );
};

export default RequestTypeSelector;
