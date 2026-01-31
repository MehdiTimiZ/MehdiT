import React from 'react';
import { OfflineStaff, User, UserRole, LeaveType } from '../types';
import { X, Calendar, Clock, User as UserIcon, Trash2, Edit } from 'lucide-react';

interface EventDetailsModalProps {
  event: OfflineStaff;
  currentUser: User | null;
  onClose: () => void;
  onDelete: (id: string) => void;
  onEdit: (event: OfflineStaff) => void;
}

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ event, currentUser, onClose, onDelete, onEdit }) => {
  const isAdmin = currentUser?.role === UserRole.ADMIN;
  const isOwner = currentUser?.id === event.userId;
  const canModify = isAdmin || isOwner;

  const getBadgeStyle = (type: LeaveType) => {
    switch (type) {
      case LeaveType.VACATION:
        return 'bg-amber-100 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-500 dark:border-amber-500/20';
      case LeaveType.MEDICAL:
        return 'bg-rose-100 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-500 dark:border-rose-500/20';
      default:
        return 'bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200" onClick={onClose}>
      <div 
        className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-sm shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6">
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                    <img src={event.avatar} alt={event.name} className="w-12 h-12 rounded-full border-2 border-slate-200 dark:border-slate-600" />
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">{event.name}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{event.role}</p>
                    </div>
                </div>
                <button onClick={onClose} className="text-slate-400 hover:text-slate-500 dark:hover:text-white transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                        <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Date Range</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.dateRange}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                        <Clock className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Duration</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">{event.duration} {event.hours ? `(${event.hours})` : ''}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                     <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getBadgeStyle(event.leaveType)}`}>
                        {event.leaveType}
                    </span>
                </div>
            </div>

            {canModify && (
                <div className="flex gap-3 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <button 
                        onClick={() => onDelete(event.id)}
                        className="flex-1 py-2 bg-rose-50 dark:bg-rose-900/20 hover:bg-rose-100 dark:hover:bg-rose-900/40 text-rose-600 dark:text-rose-400 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <Trash2 className="w-4 h-4" /> Delete
                    </button>
                    {/* Simplified Edit: For now, we allow Edit by pre-filling or re-creation flows. Here just visual or simple alert for demo, or delete-and-recreate pattern */}
                    <button 
                         onClick={() => onEdit(event)}
                         className="flex-1 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                        <Edit className="w-4 h-4" /> Edit
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};