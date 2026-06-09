import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, CheckCircle, XCircle } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, isToday } from 'date-fns';
import { getAvailableSlots, getShifts } from '../../lib/notionApi';

const AvailabilityCalendar = ({ onSelectSlot, selectedDate, selectedTime }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDateState, setSelectedDateState] = useState(selectedDate ? new Date(selectedDate) : null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState({});
  const [loading, setLoading] = useState(false);
  const [hoveredDate, setHoveredDate] = useState(null);

  // Fetch booked slots for the entire month
  useEffect(() => {
    const fetchMonthBookings = async () => {
      const start = startOfMonth(currentMonth);
      const end = endOfMonth(currentMonth);
      
      try {
        const shifts = await getShifts({
          startDate: start.toISOString(),
          endDate: end.toISOString(),
        });

        // Group bookings by date
        const bookingsByDate = {};
        shifts.forEach(shift => {
          const pickupTime = shift.properties['Pickup Time']?.date?.start;
          if (pickupTime) {
            const date = pickupTime.split('T')[0];
            if (!bookingsByDate[date]) {
              bookingsByDate[date] = [];
            }
            bookingsByDate[date].push({
              time: new Date(pickupTime).getHours(),
              status: shift.properties['Status']?.select?.name,
            });
          }
        });

        setBookedSlots(bookingsByDate);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };

    fetchMonthBookings();
  }, [currentMonth]);

  // Fetch available slots when a date is selected
  useEffect(() => {
    if (!selectedDateState) {
      setAvailableSlots([]);
      return;
    }

    const fetchSlots = async () => {
      setLoading(true);
      try {
        const dateStr = format(selectedDateState, 'yyyy-MM-dd');
        const slots = await getAvailableSlots(dateStr);
        setAvailableSlots(slots);
      } catch (error) {
        console.error('Error fetching slots:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [selectedDateState]);

  // Sync with external selectedDate prop
  useEffect(() => {
    if (selectedDate) {
      setSelectedDateState(new Date(selectedDate));
    }
  }, [selectedDate]);

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const handleDateClick = (date) => {
    setSelectedDateState(date);
    const dateStr = format(date, 'yyyy-MM-dd');
    onSelectSlot?.({ date: dateStr, time: null });
  };

  const handleTimeSelect = (time) => {
    if (!selectedDateState) return;
    const dateStr = format(selectedDateState, 'yyyy-MM-dd');
    onSelectSlot?.({ date: dateStr, time });
  };

  // Generate calendar days
  const calendarDays = React.useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth));
    const end = endOfWeek(endOfMonth(currentMonth));
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  // Check if a date has bookings
  const getDateStatus = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const bookings = bookedSlots[dateStr] || [];
    
    if (bookings.length === 0) return 'available';
    
    const confirmedBookings = bookings.filter(b => 
      ['Confirmed', 'In Progress', 'New Request'].includes(b.status)
    );
    
    if (confirmedBookings.length >= 12) return 'fully-booked';
    if (confirmedBookings.length > 0) return 'partially-booked';
    return 'available';
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="availability-calendar">
      {/* Calendar Header */}
      <div className="calendar-header">
        <h3 className="calendar-title">
          <CalendarIcon size={20} />
          Select Date & Time
        </h3>
        <div className="month-navigation">
          <button onClick={handlePrevMonth} className="nav-button">
            <ChevronLeft size={20} />
          </button>
          <span className="current-month">
            {format(currentMonth, 'MMMM yyyy')}
          </span>
          <button onClick={handleNextMonth} className="nav-button">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="calendar-legend">
        <div className="legend-item">
          <span className="legend-dot available"></span>
          <span>Available</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot partial"></span>
          <span>Limited</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot booked"></span>
          <span>Fully Booked</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot selected"></span>
          <span>Selected</span>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="calendar-grid-container">
        <div className="weekday-headers">
          {weekDays.map(day => (
            <div key={day} className="weekday-header">{day}</div>
          ))}
        </div>
        <div className="calendar-grid">
          {calendarDays.map((date, index) => {
            const status = getDateStatus(date);
            const isSelected = selectedDateState && isSameDay(date, selectedDateState);
            const isCurrentMonth = isSameMonth(date, currentMonth);
            const isTodayDate = isToday(date);

            return (
              <button
                key={index}
                onClick={() => handleDateClick(date)}
                onMouseEnter={() => setHoveredDate(date)}
                onMouseLeave={() => setHoveredDate(null)}
                disabled={status === 'fully-booked'}
                className={`
                  calendar-day
                  ${status}
                  ${isSelected ? 'selected' : ''}
                  ${!isCurrentMonth ? 'other-month' : ''}
                  ${isTodayDate ? 'today' : ''}
                `}
              >
                <span className="day-number">{format(date, 'd')}</span>
                {status !== 'available' && (
                  <span className={`status-indicator ${status}`}></span>
                )}
                {hoveredDate && isSameDay(date, hoveredDate) && status !== 'fully-booked' && (
                  <div className="day-tooltip">
                    {status === 'partially-booked' ? 'Limited slots' : 'Available'}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Time Slots */}
      {selectedDateState && (
        <div className="time-slots-section">
          <h4 className="time-slots-title">
            <Clock size={16} />
            Available Times for {format(selectedDateState, 'EEEE, MMMM do')}
          </h4>
          
          {loading ? (
            <div className="loading-slots">
              <div className="spinner"></div>
              <span>Loading available slots...</span>
            </div>
          ) : (
            <div className="time-slots-grid">
              {availableSlots.map((slot) => (
                <button
                  key={slot.time}
                  onClick={() => handleTimeSelect(slot.time)}
                  disabled={!slot.available}
                  className={`
                    time-slot
                    ${slot.available ? 'available' : 'booked'}
                    ${selectedTime === slot.time ? 'selected' : ''}
                  `}
                >
                  {slot.available ? (
                    <CheckCircle size={14} className="slot-icon" />
                  ) : (
                    <XCircle size={14} className="slot-icon" />
                  )}
                  <span>{slot.time}</span>
                </button>
              ))}
            </div>
          )}

          {selectedTime && (
            <div className="selection-summary">
              <CheckCircle size={16} className="summary-icon" />
              <span>
                Selected: {format(selectedDateState, 'MMM do')} at {selectedTime}
              </span>
            </div>
          )}
        </div>
      )}

      <style>{`
        .availability-calendar {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .calendar-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.25rem;
          font-weight: 600;
          color: #111827;
          margin: 0;
        }

        .month-navigation {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .nav-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.2s;
        }

        .nav-button:hover {
          background: #f3f4f6;
          border-color: #d1d5db;
        }

        .current-month {
          font-weight: 600;
          color: #374151;
          min-width: 140px;
          text-align: center;
        }

        .calendar-legend {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1rem;
          flex-wrap: wrap;
          padding: 0.75rem;
          background: #f9fafb;
          border-radius: 8px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: #6b7280;
        }

        .legend-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .legend-dot.available {
          background: #10b981;
        }

        .legend-dot.partial {
          background: #f59e0b;
        }

        .legend-dot.booked {
          background: #ef4444;
        }

        .legend-dot.selected {
          background: #3b82f6;
        }

        .calendar-grid-container {
          margin-bottom: 1.5rem;
        }

        .weekday-headers {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .weekday-header {
          text-align: center;
          font-size: 0.75rem;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          padding: 0.5rem;
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
        }

        .calendar-day {
          position: relative;
          aspect-ratio: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 2px solid transparent;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.2s;
          padding: 0.25rem;
        }

        .calendar-day:hover:not(:disabled) {
          border-color: #3b82f6;
          transform: scale(1.05);
        }

        .calendar-day:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          background: #f3f4f6;
        }

        .calendar-day.other-month {
          color: #d1d5db;
        }

        .calendar-day.today {
          border-color: #3b82f6;
          font-weight: 600;
        }

        .calendar-day.selected {
          background: #3b82f6;
          color: white;
        }

        .calendar-day.available {
          background: #ecfdf5;
        }

        .calendar-day.partial {
          background: #fffbeb;
        }

        .calendar-day.fully-booked {
          background: #fef2f2;
          text-decoration: line-through;
        }

        .day-number {
          font-size: 0.875rem;
          font-weight: 500;
        }

        .status-indicator {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          margin-top: 2px;
        }

        .status-indicator.available {
          background: #10b981;
        }

        .status-indicator.partial {
          background: #f59e0b;
        }

        .status-indicator.fully-booked {
          background: #ef4444;
        }

        .day-tooltip {
          position: absolute;
          bottom: 100%;
          left: 50%;
          transform: translateX(-50%);
          background: #1f2937;
          color: white;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          font-size: 0.75rem;
          white-space: nowrap;
          z-index: 10;
          margin-bottom: 4px;
        }

        .day-tooltip::after {
          content: '';
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          border: 4px solid transparent;
          border-top-color: #1f2937;
        }

        .time-slots-section {
          border-top: 1px solid #e5e7eb;
          padding-top: 1.5rem;
        }

        .time-slots-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 1rem;
        }

        .loading-slots {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 2rem;
          color: #6b7280;
        }

        .spinner {
          width: 24px;
          height: 24px;
          border: 3px solid #e5e7eb;
          border-top-color: #3b82f6;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .time-slots-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
          gap: 0.5rem;
        }

        .time-slot {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.75rem 0.5rem;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          font-size: 0.875rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .time-slot:hover:not(:disabled) {
          border-color: #3b82f6;
        }

        .time-slot.available {
          border-color: #10b981;
          color: #065f46;
        }

        .time-slot.available:hover {
          background: #ecfdf5;
        }

        .time-slot.booked {
          opacity: 0.5;
          cursor: not-allowed;
          border-color: #e5e7eb;
          color: #9ca3af;
          text-decoration: line-through;
        }

        .time-slot.selected {
          background: #3b82f6;
          border-color: #3b82f6;
          color: white;
        }

        .slot-icon {
          flex-shrink: 0;
        }

        .selection-summary {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1rem;
          padding: 0.75rem;
          background: #ecfdf5;
          border-radius: 8px;
          color: #065f46;
          font-weight: 500;
        }

        .summary-icon {
          color: #10b981;
        }

        @media (max-width: 640px) {
          .availability-calendar {
            padding: 1rem;
          }

          .calendar-legend {
            gap: 0.75rem;
          }

          .legend-item {
            font-size: 0.75rem;
          }

          .weekday-header {
            font-size: 0.625rem;
            padding: 0.25rem;
          }

          .day-number {
            font-size: 0.75rem;
          }

          .time-slots-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </div>
  );
};

export default AvailabilityCalendar;
