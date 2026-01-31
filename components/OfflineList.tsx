import React from 'react';
import { OfflineStaff, LeaveType } from '../types';

interface OfflineListProps {
  staff: OfflineStaff[];
  onViewCalendar: () => void;
}

export const OfflineList: React.FC<OfflineListProps> = ({ staff, onViewCalendar }) => {
  const getBadgeStyle = (type: LeaveType) => {
    switch (type) {
      case LeaveType.VACATION:
        return 'bg-amber-100 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-500 dark:border-amber-500/20';
      case LeaveType.MEDICAL:
        return 'bg-rose-100 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-500 dark:border-rose-500/20';
      case LeaveType.PROFESSIONAL:
        return 'bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20';
      default:
        return 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  // Only show first 3 for the preview
  const displayStaff = staff.slice(0, 3);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/50 overflow-hidden flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5">
      <div className="p-6 flex justify-between items-center border-b border-slate-200 dark:border-slate-700/50">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Who is Offline Today</h3>
        <button 
          onClick={onViewCalendar}
          className="text-blue-600 dark:text-blue-400 text-sm hover:text-blue-500 dark:hover:text-blue-300 transition-colors font-medium hover:underline"
        >
          View Calendar
        </button>
      </div>
      
      <div className="flex-1">
        {displayStaff.length > 0 ? (
          displayStaff.map((person) => (
            <div key={person.id} className="p-4 sm:p-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-700/30 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
              <div className="flex items-center gap-4">
                <img 
                  src={person.avatar} 
                  alt={person.name} 
                  className="w-10 h-10 rounded-full object-cover border-2 border-slate-200 dark:border-slate-600"
                />
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">{person.name}</p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{person.role}</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-slate-900 dark:text-white mb-1 font-medium block sm:hidden">{person.leaveType}</p>
                <div className="hidden sm:flex flex-col items-end gap-1">
                   <span className="text-slate-900 dark:text-white text-sm font-medium">
                      {person.leaveType === LeaveType.VACATION && "Annual Leave"}
                      {person.leaveType === LeaveType.MEDICAL && "Sick Leave"}
                      {person.leaveType === LeaveType.PROFESSIONAL && "Off-site Training"}
                   </span>
                   <span className="text-xs text-slate-500">{person.dateRange}</span>
                </div>
                <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${getBadgeStyle(person.leaveType)}`}>
                  {person.leaveType}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-slate-500">
            No one is currently offline.
          </div>
        )}
      </div>

      <button 
        onClick={onViewCalendar}
        className="w-full py-4 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/50 text-slate-500 dark:text-slate-400 text-sm font-medium transition-colors border-t border-slate-200 dark:border-slate-700/50"
      >
        View Full Schedule
      </button>
    </div>
  );
};