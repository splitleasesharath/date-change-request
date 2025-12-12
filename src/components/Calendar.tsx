import React, { useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BookingLease, DateChangeRequest, CalendarDay, RequestType } from '../types';
import {
  getCalendarDays,
  formatMonthYear,
  getNextMonth,
  getPreviousMonth,
  WEEKDAYS,
} from '../utils/dateUtils';

interface CalendarProps {
  lease: BookingLease;
  currentDate: Date;
  dateToAdd: Date | null;
  dateToRemove: Date | null;
  selectedRequestType: RequestType;
  pendingRequests: DateChangeRequest[];
  onDateSelect: (date: Date) => void;
  onMonthChange: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  lease,
  currentDate,
  dateToAdd,
  dateToRemove,
  selectedRequestType,
  pendingRequests,
  onDateSelect,
  onMonthChange,
}) => {
  const calendarDays = useMemo(() =>
    getCalendarDays(currentDate, lease, dateToAdd, dateToRemove, pendingRequests),
    [currentDate, lease, dateToAdd, dateToRemove, pendingRequests]
  );

  const handlePreviousMonth = () => {
    onMonthChange(getPreviousMonth(currentDate));
  };

  const handleNextMonth = () => {
    onMonthChange(getNextMonth(currentDate));
  };

  const handleDayClick = (day: CalendarDay) => {
    if (!day.isCurrentMonth) return;
    if (day.isBlocked) return;

    // Logic based on request type
    switch (selectedRequestType) {
      case 'adding':
        // Can only add dates that are not already in the lease
        if (!day.isLeaseNight && day.isAvailable) {
          onDateSelect(day.date);
        }
        break;
      case 'removing':
        // Can only remove dates that are in the lease
        if (day.isLeaseNight && !day.isMoveIn && !day.isMoveOut) {
          onDateSelect(day.date);
        }
        break;
      case 'swapping':
        // First select date to remove (from lease), then date to add (available)
        if (!dateToRemove) {
          // Select date to remove
          if (day.isLeaseNight && !day.isMoveIn && !day.isMoveOut) {
            onDateSelect(day.date);
          }
        } else {
          // Select date to add
          if (!day.isLeaseNight && day.isAvailable) {
            onDateSelect(day.date);
          }
        }
        break;
    }
  };

  const getDayClassName = (day: CalendarDay): string => {
    const classes = ['dcr-calendar-day'];

    if (!day.isCurrentMonth) {
      classes.push('other-month');
      return classes.join(' ');
    }

    if (day.isToday) classes.push('today');
    if (day.isSelected) classes.push('selected');
    if (day.isPendingAdd) classes.push('pending-add');
    if (day.isPendingRemove) classes.push('pending-remove');

    if (day.isMoveIn) {
      classes.push('move-in');
    } else if (day.isMoveOut) {
      classes.push('move-out');
    } else if (day.isLeaseNight) {
      classes.push('lease-night');
    } else if (day.isBlocked) {
      classes.push('blocked');
    } else if (day.isAvailable) {
      classes.push('available');
    } else {
      classes.push('unavailable');
    }

    return classes.join(' ');
  };

  return (
    <div className="dcr-calendar-container">
      <div className="dcr-calendar-header">
        <div className="dcr-calendar-nav">
          <button
            className="dcr-calendar-nav-btn"
            onClick={handlePreviousMonth}
            aria-label="Previous month"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            className="dcr-calendar-nav-btn"
            onClick={handleNextMonth}
            aria-label="Next month"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <span className="dcr-calendar-month">{formatMonthYear(currentDate)}</span>
      </div>

      <div className="dcr-calendar-grid">
        {WEEKDAYS.map((weekday) => (
          <div key={weekday} className="dcr-calendar-weekday">
            {weekday}
          </div>
        ))}

        {calendarDays.map((day, index) => (
          <div
            key={index}
            className={getDayClassName(day)}
            onClick={() => handleDayClick(day)}
          >
            {day.date.getDate()}
          </div>
        ))}
      </div>

      <CalendarLegend />
    </div>
  );
};

const CalendarLegend: React.FC = () => {
  const legendItems = [
    { label: 'Available Nights', className: 'available' },
    { label: 'Lease Nights', className: 'lease-night' },
    { label: 'Blocked Manually', className: 'blocked' },
    { label: 'Night Not Available', className: 'unavailable' },
    { label: 'Move-In', className: 'move-in' },
    { label: 'Move-Out', className: 'move-out' },
  ];

  return (
    <div className="dcr-legend">
      {legendItems.map((item) => (
        <div key={item.className} className="dcr-legend-item">
          <div className={`dcr-legend-color ${item.className}`} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Calendar;
