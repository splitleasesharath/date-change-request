// Date Change Request Status Option Set
export type DateChangeRequestStatus =
  | 'waiting_for_answer'
  | 'accepted'
  | 'rejected'
  | 'soon_to_expire'
  | 'expired'
  | 'cancelled';

// Stay Status Option Set
export type StayStatus = 'not_started' | 'started' | 'in_progress' | 'completed';

// Request Type
export type RequestType = 'adding' | 'removing' | 'swapping';

// User type
export interface User {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
}

// Host Account type
export interface HostAccount {
  id: string;
  user: User;
  businessName?: string;
}

// Listing type
export interface Listing {
  id: string;
  title: string;
  address?: string;
  nightlyPrice: number;
  images?: string[];
}

// Cancellation Policy type
export interface CancellationPolicy {
  id: string;
  name: string;
  description: string;
}

// Night type
export interface Night {
  id: string;
  date: Date;
  isBlocked: boolean;
  isFlexible: boolean;
}

// Payment Record type
export interface PaymentRecord {
  id: string;
  amount: number;
  date: Date;
  status: 'pending' | 'completed' | 'failed';
}

// Payments from Date Changes type
export interface PaymentFromDateChange {
  id: string;
  amount: number;
  date: Date;
  dateChangeRequest: string; // reference to DateChangeRequest id
}

// Proposal type
export interface Proposal {
  id: string;
  hcNightlyPrice: number;
}

// Booking Stay type
export interface BookingStay {
  id: string;
  datesInTime: Date[];
  guest: User;
  host: User;
  lease: string; // reference to BookingLease id
  listing: Listing;
  nights: Night[];
  stayStatus: StayStatus;
}

// Date Change Request type
export interface DateChangeRequest {
  id: string;
  comparedToRegularRate?: number; // %compared to regular rate
  answerDate?: Date;
  answerToRequest?: string;
  dateAdded?: Date;
  dateRemoved?: Date;
  decisionOutcomeScore?: number;
  expirationDate: Date;
  expirationWorkflowId?: string;
  leadTimeOfRequest?: number;
  lease: string; // reference to BookingLease id
  listOfNewDates: Date[];
  listOfOldDates: Date[];
  messageFromRequester?: string;
  notificationExpiration?: string;
  onTimeScore?: number;
  priceRateOfNight?: number;
  requestReceiver: User;
  requestStatus: DateChangeRequestStatus;
  requestedBy: User;
  responseTimeMinutes?: number;
  stayAssociated1?: BookingStay;
  stayAssociated2?: BookingStay;
  typeOfRequest: RequestType;
  visibleToGuest: boolean;
  visibleToHost: boolean;
  createdAt: Date;
}

// Booking Lease type (Primary Content Type)
export interface BookingLease {
  id: string;
  agreementNumber: string;
  blockedNights: Night[];
  cancellationPolicy?: CancellationPolicy;
  checkInCode?: string;
  contracts: string[];
  creditCardAuthorization?: string;
  currentPaymentNumber: number;
  currentWeekNumber: number;
  dateChangeRequests: DateChangeRequest[];
  datesForPayment: Date[];
  firstPaymentDate?: Date;
  flexibleNights: Night[];
  guest: User;
  host: HostAccount;
  listing: Listing;
  nextPayment?: number;
  nextPaymentDueDate?: Date;
  paidToDateFromGuest: number;
  paidToDateToHost: number;
  participants: User[];
  paymentRecordsGuest: PaymentRecord[];
  paymentRecordsSLHost: PaymentRecord[];
  paymentsFromDateChanges: PaymentFromDateChange[];
  proposal?: Proposal;
  reputationScoreGuest: number;
  reputationScoreHost: number;
  reservationPeriod: {
    start: Date;
    end: Date;
  };
  throttlingGuestAbility: boolean;
  throttlingGuestNotShow: boolean;
  throttlingHostNotShow: boolean;
  throttlingHostAbility: boolean;
  totalAmountOfPayments: number;
  totalCompensation: number;
  totalRent: number;
  totalWeekCount: number;
  listOfBookedDatesAfterRequests: Date[];
}

// Component Props Types

export interface DateChangeRequestPopupProps {
  lease: BookingLease;
  currentUser: User;
  isOpen: boolean;
  onClose: () => void;
  onRequestCreated?: (request: DateChangeRequest) => void;
  onRequestAccepted?: (request: DateChangeRequest) => void;
  onRequestDeclined?: (request: DateChangeRequest) => void;
  requestToManage?: DateChangeRequest;
}

// Custom State type for the component
export interface DateChangeRequestState {
  calendarStartDate: Date;
  openRequests: boolean;
  percentageOfNewNightlyRate: number;
  requestCreated: DateChangeRequest | null;
  isRequestCreated: boolean;
  requestToManage: DateChangeRequest | null;
  section: 'calendar' | 'reputation' | 'disable-request-creation';
  sendingDate: Date | null;
  stepDateChange: number;
  dateToAdd: Date | null;
  dateToRemove: Date | null;
  selectedRequestType: RequestType;
  message: string;
  priceOfRequest: number;
}

// API Request types
export interface CreateDateChangeRequestPayload {
  leaseId: string;
  userId: string;
  dateToAdd?: Date;
  dateToRemove?: Date;
  message?: string;
  price: number;
  percentPriceChange: number;
  requestType: RequestType;
}

export interface RespondToRequestPayload {
  requestId: string;
  response: 'accept' | 'decline';
  message?: string;
}

// Calendar Day type for UI
export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  isLeaseNight: boolean;
  isBlocked: boolean;
  isAvailable: boolean;
  isFlexible: boolean;
  isMoveIn: boolean;
  isMoveOut: boolean;
  isSelected: boolean;
  isPendingAdd: boolean;
  isPendingRemove: boolean;
}

// Legend Item type
export interface LegendItem {
  label: string;
  color: string;
  type: 'available' | 'lease' | 'blocked' | 'unavailable' | 'moveOut' | 'moveIn';
}
