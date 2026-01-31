import React from 'react';
import { ShiftDistributionData } from '../types';
import { Clock, Users } from 'lucide-react';

interface ShiftDistributionProps {
  data: ShiftDistributionData;
}

export const ShiftDistribution: React.FC<ShiftDistributionProps> = ({ data }) => {
  // Calculate percentages based on total staff
  const getPercent = (count: number) => {
      if (data.totalStaff === 0) return 0;
      return Math.round((count / data.totalStaff) * 100);
  };

  const morningPct = getPercent(data.morning);
  const middayPct = getPercent(data.midday);
  const afternoonPct = getPercent(data.afternoon);

  // Helper for color based on coverage
  const getColor = (pct: number) => {
      if (pct > 80) return 'bg-emerald-500';
      if (pct > 50) return 'bg-blue-500';
      return 'bg-amber-500';
  };
  
  const getTextColor = (pct: number) => {
      if (pct > 80) return 'text-emerald-600 dark:text-emerald-400';
      if (pct > 50) return 'text-blue-600 dark:text-blue-400';
      return 'text-amber-600 dark:text-amber-400';
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700/50 h-full flex flex-col shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex justify-between items-start mb-6">
        <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Daily Team Availability</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Real-time coverage based on leave calendar</p>
        </div>
        <Users className="w-5 h-5 text-slate-400" />
      </div>
      
      <div className="space-y-6 flex-1 flex flex-col justify-center">
        
        {/* Morning Slot */}
        <div>
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">09:00 - 12:00</span>
                </div>
                <span className={`text-sm font-bold ${getTextColor(morningPct)}`}>{morningPct}% Coverage</span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                    className={`h-full ${getColor(morningPct)} transition-all duration-1000 ease-out`} 
                    style={{ width: `${morningPct}%` }} 
                />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                <span>Morning Shift</span>
                <span>{data.morning} / {data.totalStaff} staff</span>
            </div>
        </div>

        {/* Midday Slot */}
        <div>
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">12:00 - 14:00</span>
                </div>
                <span className={`text-sm font-bold ${getTextColor(middayPct)}`}>{middayPct}% Coverage</span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                    className={`h-full ${getColor(middayPct)} transition-all duration-1000 ease-out`} 
                    style={{ width: `${middayPct}%` }} 
                />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                <span>Lunch / Mid-Day</span>
                <span>{data.midday} / {data.totalStaff} staff</span>
            </div>
        </div>

        {/* Afternoon Slot */}
        <div>
            <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-slate-400" />
                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">14:00 - 17:00</span>
                </div>
                <span className={`text-sm font-bold ${getTextColor(afternoonPct)}`}>{afternoonPct}% Coverage</span>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div 
                    className={`h-full ${getColor(afternoonPct)} transition-all duration-1000 ease-out`} 
                    style={{ width: `${afternoonPct}%` }} 
                />
            </div>
             <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                <span>Afternoon Shift</span>
                <span>{data.afternoon} / {data.totalStaff} staff</span>
            </div>
        </div>

      </div>
      
      {/* Privacy Note */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700/50 text-center">
          <p className="text-[10px] text-slate-400">
              * Aggregated team data. Individual schedules are private.
          </p>
      </div>
    </div>
  );
};