import React, { useState } from 'react';
import { DateChangeRequestPopup } from './components';
import { BookingLease, User, DateChangeRequest } from './types';

// Sample data for demonstration
const sampleUser: User = {
  id: 'user-1',
  name: 'John Doe',
  email: 'john@example.com',
};

const sampleHost: User = {
  id: 'host-1',
  name: 'Jane Smith',
  email: 'jane@example.com',
};

const sampleLease: BookingLease = {
  id: 'lease-1',
  agreementNumber: 'AGR-2024-001',
  blockedNights: [],
  checkInCode: '1234',
  contracts: [],
  currentPaymentNumber: 1,
  currentWeekNumber: 1,
  dateChangeRequests: [],
  datesForPayment: [],
  firstPaymentDate: new Date('2024-01-15'),
  flexibleNights: [],
  guest: sampleUser,
  host: {
    id: 'host-account-1',
    user: sampleHost,
  },
  listing: {
    id: 'listing-1',
    title: 'Cozy Downtown Apartment',
    address: '123 Main St, San Francisco, CA',
    nightlyPrice: 150,
  },
  nextPayment: 450,
  nextPaymentDueDate: new Date('2024-02-01'),
  paidToDateFromGuest: 1350,
  paidToDateToHost: 1200,
  participants: [sampleUser, sampleHost],
  paymentRecordsGuest: [],
  paymentRecordsSLHost: [],
  paymentsFromDateChanges: [],
  proposal: {
    id: 'proposal-1',
    hcNightlyPrice: 150,
  },
  reputationScoreGuest: 85,
  reputationScoreHost: 92,
  reservationPeriod: {
    start: new Date('2024-01-15'),
    end: new Date('2024-03-15'),
  },
  throttlingGuestAbility: true,
  throttlingGuestNotShow: false,
  throttlingHostNotShow: false,
  throttlingHostAbility: true,
  totalAmountOfPayments: 9000,
  totalCompensation: 8100,
  totalRent: 9000,
  totalWeekCount: 8,
  listOfBookedDatesAfterRequests: [],
};

function App() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [currentUserType, setCurrentUserType] = useState<'guest' | 'host'>('guest');

  const currentUser = currentUserType === 'guest' ? sampleUser : sampleHost;

  const handleRequestCreated = (request: DateChangeRequest) => {
    console.log('Request created:', request);
    alert(`Request created successfully!\nType: ${request.typeOfRequest}\nID: ${request.id}`);
  };

  const handleRequestAccepted = (request: DateChangeRequest) => {
    console.log('Request accepted:', request);
    alert(`Request accepted!\nID: ${request.id}`);
  };

  const handleRequestDeclined = (request: DateChangeRequest) => {
    console.log('Request declined:', request);
    alert(`Request declined.\nID: ${request.id}`);
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '24px', fontFamily: 'DM Sans, sans-serif' }}>
        Date Change Request Demo
      </h1>

      <div style={{ marginBottom: '24px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
          View as:
        </label>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setCurrentUserType('guest')}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: currentUserType === 'guest' ? '2px solid #6D31C2' : '1px solid #ccc',
              backgroundColor: currentUserType === 'guest' ? '#FCFAFF' : '#fff',
              cursor: 'pointer',
              fontWeight: currentUserType === 'guest' ? '600' : '400',
            }}
          >
            Guest ({sampleUser.name})
          </button>
          <button
            onClick={() => setCurrentUserType('host')}
            style={{
              padding: '10px 20px',
              borderRadius: '8px',
              border: currentUserType === 'host' ? '2px solid #6D31C2' : '1px solid #ccc',
              backgroundColor: currentUserType === 'host' ? '#FCFAFF' : '#fff',
              cursor: 'pointer',
              fontWeight: currentUserType === 'host' ? '600' : '400',
            }}
          >
            Host ({sampleHost.name})
          </button>
        </div>
      </div>

      <div
        style={{
          padding: '24px',
          backgroundColor: '#fff',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          marginBottom: '24px',
        }}
      >
        <h2 style={{ marginBottom: '16px', fontSize: '18px' }}>
          {sampleLease.listing.title}
        </h2>
        <p style={{ color: '#777', marginBottom: '8px' }}>
          {sampleLease.listing.address}
        </p>
        <p style={{ marginBottom: '8px' }}>
          <strong>Reservation:</strong>{' '}
          {sampleLease.reservationPeriod.start.toLocaleDateString()} -{' '}
          {sampleLease.reservationPeriod.end.toLocaleDateString()}
        </p>
        <p style={{ marginBottom: '16px' }}>
          <strong>Nightly Rate:</strong> ${sampleLease.listing.nightlyPrice}
        </p>
        <button
          onClick={() => setIsPopupOpen(true)}
          style={{
            padding: '12px 24px',
            backgroundColor: '#6D31C2',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: '500',
            cursor: 'pointer',
          }}
        >
          Request Date Changes
        </button>
      </div>

      <div
        style={{
          padding: '20px',
          backgroundColor: '#f9f9f9',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#666',
        }}
      >
        <h3 style={{ marginBottom: '12px', color: '#333' }}>Features Demo:</h3>
        <ul style={{ paddingLeft: '20px', lineHeight: '1.8' }}>
          <li>Add, Remove, or Swap dates in a lease</li>
          <li>Calendar with color-coded date indicators</li>
          <li>Throttling system (warnings at 5+ requests, blocked at 10+)</li>
          <li>Price slider for proposing nightly rates</li>
          <li>Optional message with requests</li>
          <li>Request management for accepting/declining</li>
          <li>Reputation score display</li>
          <li>Responsive design for mobile and desktop</li>
        </ul>
      </div>

      <DateChangeRequestPopup
        lease={sampleLease}
        currentUser={currentUser}
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onRequestCreated={handleRequestCreated}
        onRequestAccepted={handleRequestAccepted}
        onRequestDeclined={handleRequestDeclined}
      />
    </div>
  );
}

export default App;
