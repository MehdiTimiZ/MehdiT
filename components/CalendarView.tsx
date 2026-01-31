import React, { useState } from 'react';
import { OfflineStaff, LeaveType, CompanyEvent } from '../types';
import { ChevronLeft, ChevronRight, Plus, Flag, Calendar } from 'lucide-react';

interface CalendarViewProps {
  offlineStaff: OfflineStaff[];
  holidays: CompanyEvent[];
  onRequestLeave: (day?: number) => void;
  onEventClick?: (event: OfflineStaff) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ offlineStaff, holidays, onRequestLeave, onEventClick }) => {
  // Navigation State
  const [currentDate, setCurrentDate] = useState(new Date()); 

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Helper for generating grid
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sunday
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Filter for holidays specifically for this view
  const currentMonthName = currentDate.toLocaleString('default', { month: 'short' });
  const monthHolidays = holidays.filter(h => h.date.includes(currentMonthName));

  const handlePrevMonth = () => {
      setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
      setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setCurrentDate(new Date(parseInt(e.target.value), month, 1));
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      setCurrentDate(new Date(year, parseInt(e.target.value), 1));
  };

  // Improved date checking using strict ISO comparisons
  const getEventsForDay = (day: number) => {
    // Construct local YYYY-MM-DD
    const checkIso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    return offlineStaff.filter(staff => {
        // Fallback for mock data without ISO dates (shouldn't happen with new creates but good for safety)
        if (!staff.startDate || !staff.endDate) {
             return staff.dateRange.includes(currentMonthName) && staff.dateRange.includes(String(day));
        }
        return checkIso >= staff.startDate && checkIso <= staff.endDate;
    });
  };

  const getHolidayForDay = (day: number) => {
      return monthHolidays.find(h => {
          const holidayDay = parseInt(h.date.split(',')[0].split(' ')[1]);
          return holidayDay === day;
      });
  };

  // Styling for Selects
  const selectClass = "bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-0 font-bold text-sm sm:text-base outline-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 rounded px-2 py-1 transition-colors";

  return (
    <div className="p-4 sm:p-6 lg:p-8 h-full flex flex-col animate-in fade-in duration-500">
       {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 lg:mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">Schedule & Leaves</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Czech Republic Public Holidays & Team Availability</p>
        </div>
        
        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
             <div className="flex items-center bg-white dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700 shadow-sm">
                <button 
                    onClick={handlePrevMonth}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-2 px-2">
                    <select 
                        value={month} 
                        onChange={handleMonthChange}
                        className={selectClass}
                    >
                        {Array.from({length: 12}, (_, i) => (
                            <option key={i} value={i} className="text-slate-900 bg-white dark:bg-slate-800 dark:text-white">
                                {new Date(0, i).toLocaleString('default', { month: 'long' })}
                            </option>
                        ))}
                    </select>

                    <select 
                        value={year} 
                        onChange={handleYearChange}
                        className={selectClass}
                    >
                        {[2023, 2024, 2025].map(y => (
                            <option key={y} value={y} className="text-slate-900 bg-white dark:bg-slate-800 dark:text-white">{y}</option>
                        ))}
                    </select>
                </div>

                <button 
                    onClick={handleNextMonth}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
             </div>

             <button 
                onClick={() => onRequestLeave()}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-lg shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all active:scale-95 text-sm hover:shadow-xl hover:-translate-y-0.5"
             >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Request</span>
                <span className="sm:hidden">New</span>
             </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col shadow-lg hover:shadow-2xl transition-all duration-500">
        {/* Days Header */}
        <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {day}
                </div>
            ))}
        </div>
        
        {/* Days Cells */}
        <div className="grid grid-cols-7 auto-rows-fr flex-1 bg-white dark:bg-slate-800 perspective-1000">
             {/* Empty cells for padding start of month */}
             {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                 <div key={`empty-${i}`} className="border-b border-r border-slate-100 dark:border-slate-700/30 bg-slate-50/50 dark:bg-slate-900/20" />
             ))}

             {days.map(day => {
                 const events = getEventsForDay(day);
                 const holiday = getHolidayForDay(day);
                 const isToday = day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear();
                 
                 return (
                     <div 
                        key={day} 
                        onClick={() => onRequestLeave(day)}
                        className={`group min-h-[100px] border-b border-r border-slate-100 dark:border-slate-700/50 p-2 transition-all duration-300 cursor-pointer relative 
                            hover:z-10 hover:shadow-xl hover:scale-[1.02] hover:border-transparent
                            ${isToday ? 'bg-blue-50 dark:bg-blue-900/10' : 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700'}
                            ${holiday ? 'bg-red-50 dark:bg-red-900/10' : ''}
                        `}
                     >
                         <div className="flex justify-between items-start mb-2 pointer-events-none">
                            <span className={`text-xs sm:text-sm font-medium w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center rounded-full transition-transform group-hover:scale-110 ${isToday ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' : 'text-slate-500 dark:text-slate-400'}`}>
                                {day}
                            </span>
                            
                            {holiday && (
                                <div className="absolute top-2 right-2" title={holiday.title}>
                                    <Flag className="w-4 h-4 text-red-500" />
                                </div>
                            )}

                            {/* Hover Add Button */}
                            {!holiday && (
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2">
                                    <Plus className="w-4 h-4 text-blue-500" />
                                </div>
                            )}
                         </div>

                         <div className="space-y-1 overflow-y-auto max-h-[80px] custom-scrollbar">
                             {holiday && (
                                 <div className="text-[10px] px-1.5 py-1 rounded bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 truncate font-semibold">
                                     {holiday.title}
                                 </div>
                             )}
                             {events.map(event => (
                                 <div 
                                    key={event.id} 
                                    onClick={(e) => { e.stopPropagation(); onEventClick && onEventClick(event); }}
                                    className="text-[10px] sm:text-xs px-1.5 py-1 rounded bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 truncate flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors shadow-sm hover:scale-105 origin-left" 
                                    title={`${event.name} - ${event.leaveType}`}
                                 >
                                     <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                         event.leaveType === LeaveType.VACATION ? 'bg-amber-500' :
                                         event.leaveType === LeaveType.MEDICAL ? 'bg-rose-500' : 'bg-blue-500'
                                     }`} />
                                     <span className="text-slate-600 dark:text-slate-300 truncate">{event.name}</span>
                                 </div>
                             ))}
                         </div>
                     </div>
                 )
             })}
        </div>
      </div>
    </div>
  );
};