import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  count: number;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  changeText: string;
  changeColor: string;
  statusLabel?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  count,
  icon: Icon,
  iconColor,
  iconBg,
  changeText,
  changeColor,
  statusLabel = 'Available Now'
}) => {
  return (
    <div className="glass-card rounded-xl p-6 hover:-translate-y-2 transition-all duration-300 transform perspective-1000 group">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-3 rounded-lg bg-slate-800/50 border border-white/5 shadow-inner`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        <span className={`text-xs font-semibold ${changeColor} bg-slate-900/50 px-2 py-1 rounded-full border border-white/5`}>
          {changeText}
        </span>
      </div>
      
      <div className="relative z-10">
        <p className="text-slate-400 text-sm font-medium mb-1">{statusLabel}</p>
        <h3 className="text-3xl font-bold text-white drop-shadow-md group-hover:text-blue-200 transition-colors">{count} Members</h3>
      </div>
      
      {/* Glow Effect */}
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full group-hover:bg-blue-500/20 transition-all duration-500"></div>
    </div>
  );
};