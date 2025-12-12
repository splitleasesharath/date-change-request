import { useState, useCallback, useMemo } from 'react';
import {
  DateChangeRequestState,
  BookingLease,
  User,
  DateChangeRequest,
  RequestType,
  CreateDateChangeRequestPayload
} from '../types';
import { getExpirationDate } from '../utils/dateUtils';

const THROTTLE_WARNING_THRESHOLD = 5;
const THROTTLE_BLOCK_THRESHOLD = 10;

interface UseDateChangeRequestProps {
  lease: BookingLease;
  currentUser: User;
  requestToManage?: DateChangeRequest;
  onRequestCreated?: (request: DateChangeRequest) => void;
  onRequestAccepted?: (request: DateChangeRequest) => void;
  onRequestDeclined?: (request: DateChangeRequest) => void;
}

interface UseDateChangeRequestReturn {
  state: DateChangeRequestState;
  actions: {
    setCalendarStartDate: (date: Date) => void;
    setStep: (step: number) => void;
    setDateToAdd: (date: Date | null) => void;
    setDateToRemove: (date: Date | null) => void;
    setSelectedRequestType: (type: RequestType) => void;
    setMessage: (message: string) => void;
    setPriceOfRequest: (price: number) => void;
    setPercentage: (percent: number) => void;
    setSection: (section: DateChangeRequestState['section']) => void;
    createRequest: () => Promise<void>;
    acceptRequest: () => Promise<void>;
    declineRequest: (responseMessage?: string) => Promise<void>;
    cancelRequest: () => Promise<void>;
    resetState: () => void;
    goToNextStep: () => void;
    goToPreviousStep: () => void;
    closeWarning: () => void;
  };
  computed: {
    isHost: boolean;
    isGuest: boolean;
    pendingRequestCount: number;
    canCreateRequest: boolean;
    shouldShowWarning1: boolean;
    shouldShowWarning2: boolean;
    isRequestBlocked: boolean;
    filteredRequests: DateChangeRequest[];
    baseNightlyPrice: number;
  };
  warnings: {
    showWarning1: boolean;
    showWarning2: boolean;
  };
}

const initialState: DateChangeRequestState = {
  calendarStartDate: new Date(),
  openRequests: false,
  percentageOfNewNightlyRate: 100,
  requestCreated: null,
  isRequestCreated: false,
  requestToManage: null,
  section: 'calendar',
  sendingDate: null,
  stepDateChange: 1,
  dateToAdd: null,
  dateToRemove: null,
  selectedRequestType: 'adding',
  message: '',
  priceOfRequest: 0,
};

export function useDateChangeRequest({
  lease,
  currentUser,
  requestToManage: initialRequestToManage,
  onRequestCreated,
  onRequestAccepted,
  onRequestDeclined,
}: UseDateChangeRequestProps): UseDateChangeRequestReturn {
  const [state, setState] = useState<DateChangeRequestState>({
    ...initialState,
    requestToManage: initialRequestToManage || null,
    priceOfRequest: lease.proposal?.hcNightlyPrice || 0,
  });

  const [showWarning1, setShowWarning1] = useState(false);
  const [showWarning2, setShowWarning2] = useState(false);

  // Computed values
  const isHost = useMemo(() =>
    currentUser.id === lease.host.user.id,
    [currentUser.id, lease.host.user.id]
  );

  const isGuest = useMemo(() =>
    currentUser.id === lease.guest.id,
    [currentUser.id, lease.guest.id]
  );

  const filteredRequests = useMemo(() =>
    lease.dateChangeRequests.filter(
      req => req.requestStatus === 'waiting_for_answer'
    ),
    [lease.dateChangeRequests]
  );

  const pendingRequestCount = filteredRequests.length;

  const shouldShowWarning1 = useMemo(() => {
    const shouldShow = pendingRequestCount >= THROTTLE_WARNING_THRESHOLD &&
                       pendingRequestCount < THROTTLE_BLOCK_THRESHOLD;
    if (isHost) {
      return shouldShow && !lease.throttlingHostNotShow;
    }
    return shouldShow && !lease.throttlingGuestNotShow;
  }, [pendingRequestCount, isHost, lease.throttlingHostNotShow, lease.throttlingGuestNotShow]);

  const shouldShowWarning2 = pendingRequestCount >= THROTTLE_BLOCK_THRESHOLD;

  const isRequestBlocked = shouldShowWarning2;

  const canCreateRequest = useMemo(() => {
    if (isRequestBlocked) return false;

    const { selectedRequestType, dateToAdd, dateToRemove } = state;

    switch (selectedRequestType) {
      case 'adding':
        return dateToAdd !== null;
      case 'removing':
        return dateToRemove !== null;
      case 'swapping':
        return dateToAdd !== null && dateToRemove !== null;
      default:
        return false;
    }
  }, [state.selectedRequestType, state.dateToAdd, state.dateToRemove, isRequestBlocked]);

  const baseNightlyPrice = lease.proposal?.hcNightlyPrice || 100;

  // Actions
  const setCalendarStartDate = useCallback((date: Date) => {
    setState(prev => ({ ...prev, calendarStartDate: date }));
  }, []);

  const setStep = useCallback((step: number) => {
    setState(prev => ({ ...prev, stepDateChange: step }));
  }, []);

  const setDateToAdd = useCallback((date: Date | null) => {
    setState(prev => ({ ...prev, dateToAdd: date }));
  }, []);

  const setDateToRemove = useCallback((date: Date | null) => {
    setState(prev => ({ ...prev, dateToRemove: date }));
  }, []);

  const setSelectedRequestType = useCallback((type: RequestType) => {
    setState(prev => ({
      ...prev,
      selectedRequestType: type,
      dateToAdd: type === 'removing' ? null : prev.dateToAdd,
      dateToRemove: type === 'adding' ? null : prev.dateToRemove,
    }));
  }, []);

  const setMessage = useCallback((message: string) => {
    setState(prev => ({ ...prev, message }));
  }, []);

  const setPriceOfRequest = useCallback((price: number) => {
    setState(prev => ({ ...prev, priceOfRequest: price }));
  }, []);

  const setPercentage = useCallback((percent: number) => {
    setState(prev => ({
      ...prev,
      percentageOfNewNightlyRate: percent,
      priceOfRequest: (baseNightlyPrice * percent) / 100,
    }));
  }, [baseNightlyPrice]);

  const setSection = useCallback((section: DateChangeRequestState['section']) => {
    setState(prev => ({ ...prev, section }));
  }, []);

  const goToNextStep = useCallback(() => {
    setState(prev => ({ ...prev, stepDateChange: Math.min(prev.stepDateChange + 1, 3) }));
  }, []);

  const goToPreviousStep = useCallback(() => {
    setState(prev => ({ ...prev, stepDateChange: Math.max(prev.stepDateChange - 1, 1) }));
  }, []);

  const resetState = useCallback(() => {
    setState({
      ...initialState,
      priceOfRequest: baseNightlyPrice,
    });
    setShowWarning1(false);
    setShowWarning2(false);
  }, [baseNightlyPrice]);

  const closeWarning = useCallback(() => {
    setShowWarning1(false);
    setShowWarning2(false);
  }, []);

  const createRequest = useCallback(async () => {
    // Check throttling first
    if (shouldShowWarning2) {
      setShowWarning2(true);
      return;
    }

    if (shouldShowWarning1) {
      setShowWarning1(true);
      // After acknowledging warning 1, user can proceed
      // For now, we'll let them continue
    }

    const { selectedRequestType, dateToAdd, dateToRemove, message, priceOfRequest, percentageOfNewNightlyRate } = state;

    const payload: CreateDateChangeRequestPayload = {
      leaseId: lease.id,
      userId: currentUser.id,
      dateToAdd: dateToAdd || undefined,
      dateToRemove: dateToRemove || undefined,
      message,
      price: priceOfRequest,
      percentPriceChange: percentageOfNewNightlyRate,
      requestType: selectedRequestType,
    };

    // In a real implementation, this would be an API call
    // For now, we simulate creating the request
    const newRequest: DateChangeRequest = {
      id: `dcr-${Date.now()}`,
      lease: lease.id,
      requestedBy: currentUser,
      requestReceiver: isGuest ? lease.host.user : lease.guest,
      typeOfRequest: selectedRequestType,
      dateAdded: dateToAdd || undefined,
      dateRemoved: dateToRemove || undefined,
      messageFromRequester: message,
      priceRateOfNight: priceOfRequest,
      comparedToRegularRate: percentageOfNewNightlyRate,
      requestStatus: 'waiting_for_answer',
      expirationDate: getExpirationDate(48),
      listOfNewDates: dateToAdd ? [dateToAdd] : [],
      listOfOldDates: dateToRemove ? [dateToRemove] : [],
      visibleToGuest: true,
      visibleToHost: true,
      createdAt: new Date(),
    };

    setState(prev => ({
      ...prev,
      requestCreated: newRequest,
      isRequestCreated: true,
    }));

    onRequestCreated?.(newRequest);
  }, [
    state,
    lease,
    currentUser,
    isGuest,
    shouldShowWarning1,
    shouldShowWarning2,
    onRequestCreated,
  ]);

  const acceptRequest = useCallback(async () => {
    const { requestToManage } = state;
    if (!requestToManage) return;

    // In a real implementation, this would be an API call
    const updatedRequest: DateChangeRequest = {
      ...requestToManage,
      requestStatus: 'accepted',
      answerDate: new Date(),
    };

    setState(prev => ({
      ...prev,
      requestToManage: null,
      isRequestCreated: true,
    }));

    onRequestAccepted?.(updatedRequest);
  }, [state.requestToManage, onRequestAccepted]);

  const declineRequest = useCallback(async (responseMessage?: string) => {
    const { requestToManage } = state;
    if (!requestToManage) return;

    // In a real implementation, this would be an API call
    const updatedRequest: DateChangeRequest = {
      ...requestToManage,
      requestStatus: 'rejected',
      answerDate: new Date(),
      answerToRequest: responseMessage,
    };

    setState(prev => ({
      ...prev,
      requestToManage: null,
    }));

    onRequestDeclined?.(updatedRequest);
  }, [state.requestToManage, onRequestDeclined]);

  const cancelRequest = useCallback(async () => {
    const { requestCreated } = state;
    if (!requestCreated) return;

    // In a real implementation, this would be an API call
    setState(prev => ({
      ...prev,
      requestCreated: null,
      isRequestCreated: false,
    }));
  }, [state.requestCreated]);

  return {
    state,
    actions: {
      setCalendarStartDate,
      setStep,
      setDateToAdd,
      setDateToRemove,
      setSelectedRequestType,
      setMessage,
      setPriceOfRequest,
      setPercentage,
      setSection,
      createRequest,
      acceptRequest,
      declineRequest,
      cancelRequest,
      resetState,
      goToNextStep,
      goToPreviousStep,
      closeWarning,
    },
    computed: {
      isHost,
      isGuest,
      pendingRequestCount,
      canCreateRequest,
      shouldShowWarning1,
      shouldShowWarning2,
      isRequestBlocked,
      filteredRequests,
      baseNightlyPrice,
    },
    warnings: {
      showWarning1,
      showWarning2,
    },
  };
}
