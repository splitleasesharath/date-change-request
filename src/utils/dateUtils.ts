import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  isToday,
  addMonths,
  subMonths,
  isAfter,
  isBefore,
  parseISO
} from 'date-fns';
import { CalendarDay, BookingLease, DateChangeRequest } from '../types';

export function getCalendarDays(
  date: Date,
  lease: BookingLease,
  dateToAdd: Date | null,
  dateToRemove: Date | null,
  pendingRequests: DateChangeRequest[]
): CalendarDay[] {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  return days.map((day) => {
    const isLeaseNight = isDateInLease(day, lease);
    const isBlocked = isDateBlocked(day, lease);
    const isAvailable = isDateAvailable(day, lease);
    const isFlexible = isDateFlexible(day, lease);
    const isMoveIn = isSameDay(day, lease.reservationPeriod.start);
    const isMoveOut = isSameDay(day, lease.reservationPeriod.end);
    const isPendingAdd = pendingRequests.some(
      req => req.typeOfRequest === 'adding' &&
             req.requestStatus === 'waiting_for_answer' &&
             req.dateAdded && isSameDay(day, req.dateAdded)
    );
    const isPendingRemove = pendingRequests.some(
      req => req.typeOfRequest === 'removing' &&
             req.requestStatus === 'waiting_for_answer' &&
             req.dateRemoved && isSameDay(day, req.dateRemoved)
    );

    return {
      date: day,
      isCurrentMonth: isSameMonth(day, date),
      isToday: isToday(day),
      isLeaseNight,
      isBlocked,
      isAvailable,
      isFlexible,
      isMoveIn,
      isMoveOut,
      isSelected: (dateToAdd && isSameDay(day, dateToAdd)) ||
                  (dateToRemove && isSameDay(day, dateToRemove)),
      isPendingAdd,
      isPendingRemove,
    };
  });
}

export function isDateInLease(date: Date, lease: BookingLease): boolean {
  const leaseStart = lease.reservationPeriod.start;
  const leaseEnd = lease.reservationPeriod.end;
  return !isBefore(date, leaseStart) && !isAfter(date, leaseEnd);
}

export function isDateBlocked(date: Date, lease: BookingLease): boolean {
  return lease.blockedNights.some(night => isSameDay(date, night.date));
}

export function isDateAvailable(date: Date, lease: BookingLease): boolean {
  // A date is available if it's not in the current lease period
  // and not blocked
  return !isDateInLease(date, lease) && !isDateBlocked(date, lease);
}

export function isDateFlexible(date: Date, lease: BookingLease): boolean {
  return lease.flexibleNights.some(night => isSameDay(date, night.date));
}

export function formatDate(date: Date): string {
  return format(date, 'MMMM d, yyyy');
}

export function formatShortDate(date: Date): string {
  return format(date, 'MMM d');
}

export function formatMonthYear(date: Date): string {
  return format(date, 'MMMM yyyy');
}

export function getNextMonth(date: Date): Date {
  return addMonths(date, 1);
}

export function getPreviousMonth(date: Date): Date {
  return subMonths(date, 1);
}

export function getExpirationDate(hoursFromNow: number = 48): Date {
  const now = new Date();
  return new Date(now.getTime() + hoursFromNow * 60 * 60 * 1000);
}

export function calculateResponseTime(createdAt: Date, answeredAt: Date): number {
  return Math.round((answeredAt.getTime() - createdAt.getTime()) / (1000 * 60));
}

export function isExpiringSoon(expirationDate: Date, hoursThreshold: number = 6): boolean {
  const now = new Date();
  const hoursUntilExpiration = (expirationDate.getTime() - now.getTime()) / (1000 * 60 * 60);
  return hoursUntilExpiration > 0 && hoursUntilExpiration <= hoursThreshold;
}

export function hasExpired(expirationDate: Date): boolean {
  return new Date() > expirationDate;
}

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
