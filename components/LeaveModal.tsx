import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, User as UserIcon, AlertCircle, Check, ChevronDown } from 'lucide-react';
import { LeaveType, User, LeaveDuration, TeamMember, UserRole, OfflineStaff } from '../types';

interface LeaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (type: LeaveType, duration: LeaveDuration, startIso: string, endIso: string, name: string, hours?: string) => void;
  initialStartDay: number; 
  currentUser: User | null;
  teamMembers: TeamMember[];
  editData?: OfflineStaff | null; 
}

export const LeaveModal: React.FC<LeaveModalProps> = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  currentUser,
  teamMembers,
  editData
}) => {
  const [leaveType, setLeaveType] = useState<LeaveType>(LeaveType.VACATION);
  const [duration, setDuration] = useState<LeaveDuration>(LeaveDuration.FULL_DAY);
  
  // Date State
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  
  const [startHour, setStartHour] = useState('09:00');
  const [endHour, setEndHour] = useState('11:00');
  
  // User Selection State
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [error, setError] = useState('');

  const isAdmin = currentUser?.role === UserRole.ADMIN;
  const isEditing = !!editData;

  useEffect(() => {
    if (isOpen) {
      if (editData) {
          // Parse edit data
          setLeaveType(editData.leaveType);
          setDuration(editData.duration);
          
          if (editData.startDate) setStartDate(editData.startDate);
          if (editData.endDate) setEndDate(editData.endDate);

          if (editData.hours) {
               const [s, e] = editData.hours.split(' - ');
               setStartHour(s || '09:00');
               setEndHour(e || '11:00');
          }
          // Set user
          const owner = teamMembers.find(t => t.name === editData.name);
          if (owner) setSelectedUserIds([owner.id]);
          else if (currentUser?.name === editData.name) setSelectedUserIds([currentUser.id]);
          
      } else {
          // Default New
          // Ensure we get local YYYY-MM-DD
          const now = new Date();
          const localIso = now.toLocaleDateString('en-CA'); // YYYY-MM-DD
          
          setStartDate(localIso);
          setEndDate(localIso);
          
          if (currentUser) {
              setSelectedUserIds([currentUser.id]);
          }
          setDuration(LeaveDuration.FULL_DAY);
      }
      
      setError('');
      setIsDropdownOpen(false);
    }
  }, [isOpen, currentUser, editData, teamMembers]);

  const toggleUserSelection = (id: string) => {
      if (selectedUserIds.includes(id)) {
          setSelectedUserIds(prev => prev.filter(uid => uid !== id));
      } else {
          setSelectedUserIds(prev => [...prev, id]);
      }
  };

  const handleSelectAll = () => {
      if (selectedUserIds.length === teamMembers.length) {
          setSelectedUserIds([]);
      } else {
          setSelectedUserIds(teamMembers.map(m => m.id));
      }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedUserIds.length === 0) {
        setError('Please select at least one team member.');
        return;
    }

    if (!startDate || !endDate) {
        setError('Please select valid start and end dates.');
        return;
    }

    if (new Date(endDate) < new Date(startDate)) {
        setError('End date cannot be earlier than start date.');
        return;
    }

    if (duration === LeaveDuration.HOURLY) {
        if (!startHour || !endHour) {
            setError('Please select valid start and end times.');
            return;
        }
        if (startHour >= endHour) {
            setError('End time must be after start time.');
            return;
        }
    }

    const hours = duration === LeaveDuration.HOURLY ? `${startHour} - ${endHour}` : undefined;
    
    // Submit for each selected user
    selectedUserIds.forEach(id => {
        const member = teamMembers.find(m => m.id === id);
        const name = member ? member.name : (currentUser?.name || 'Unknown');
        
        onSubmit(
            leaveType,
            duration,
            startDate, // Pass ISO date
            endDate,   // Pass ISO date
            name,
            hours
        );
    });

    onClose();
  };

  const getLeaveTypeStyle = (type: LeaveType) => {
      const isSelected = leaveType === type;
      if (isSelected) return 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-105';
      return 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700';
  };

  // UNIFIED STYLING
  // This class mimics the exact look of a text input for all interactive elements
  const inputBaseClass = "w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder-slate-400 text-sm";
  const labelClass = "block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wide";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 rounded-2xl w-full max-w-lg shadow-2xl border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-700 shrink-0 bg-slate-50/50 dark:bg-slate-900/50 rounded-t-2xl">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{isEditing ? 'Edit Leave Request' : 'New Leave Request'}</h3>
            <p className="text-sm text-slate-500">Submit time off for approval</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-500 dark:hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto custom-scrollbar">
            
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-600 dark:text-red-400 text-sm animate-in slide-in-from-top-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
            </div>
          )}

          {/* Team Member Selection */}
          <div className="relative">
             <label className={labelClass}>Team Member(s)</label>
             {isAdmin && !isEditing ? (
                 <div className="relative">
                     <button 
                        type="button"
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className={`text-left flex items-center justify-between ${inputBaseClass}`}
                     >
                        <span className="truncate">
                            {selectedUserIds.length === 0 ? 'Select members...' : 
                             selectedUserIds.length === teamMembers.length ? 'All Team Members' :
                             `${selectedUserIds.length} selected`}
                        </span>
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                     </button>

                     {isDropdownOpen && (
                         <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-20 max-h-60 overflow-y-auto">
                             <div 
                                onClick={handleSelectAll}
                                className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-2 border-b border-slate-100 dark:border-slate-700/50"
                             >
                                 <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedUserIds.length === teamMembers.length ? 'bg-blue-600 border-blue-600' : 'border-slate-400'}`}>
                                     {selectedUserIds.length === teamMembers.length && <Check className="w-3 h-3 text-white" />}
                                 </div>
                                 <span className="text-sm font-bold text-slate-900 dark:text-white">Select All</span>
                             </div>
                             {teamMembers.map(member => (
                                 <div 
                                    key={member.id}
                                    onClick={() => toggleUserSelection(member.id)}
                                    className="px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer flex items-center gap-3"
                                 >
                                     <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedUserIds.includes(member.id) ? 'bg-blue-600 border-blue-600' : 'border-slate-400'}`}>
                                         {selectedUserIds.includes(member.id) && <Check className="w-3 h-3 text-white" />}
                                     </div>
                                     <img src={member.avatar} className="w-6 h-6 rounded-full" alt="" />
                                     <span className="text-sm text-slate-700 dark:text-slate-300">{member.name}</span>
                                 </div>
                             ))}
                         </div>
                     )}
                 </div>
             ) : (
                 <div className="relative">
                     <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                     <input 
                        type="text" 
                        value={isEditing ? editData?.name : (currentUser?.name || '')}
                        disabled
                        className={`${inputBaseClass} pl-10 cursor-not-allowed opacity-75 bg-slate-100 dark:bg-slate-800`}
                     />
                 </div>
             )}
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className={labelClass}>Start Date</label>
                <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className={`${inputBaseClass} dark:[color-scheme:dark]`}
                />
             </div>
             <div>
                <label className={labelClass}>End Date</label>
                <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className={`${inputBaseClass} dark:[color-scheme:dark]`}
                />
             </div>
          </div>

          {/* Duration Selector */}
          <div>
            <label className={labelClass}>Duration</label>
            <div className="relative">
                <select 
                    value={duration}
                    onChange={(e) => setDuration(e.target.value as LeaveDuration)}
                    className={`${inputBaseClass} appearance-none cursor-pointer`}
                >
                    <option value={LeaveDuration.FULL_DAY}>Full Day</option>
                    <option value={LeaveDuration.HALF_DAY_AM}>Half Day (AM)</option>
                    <option value={LeaveDuration.HALF_DAY_PM}>Half Day (PM)</option>
                    <option value={LeaveDuration.HOURLY}>Hourly Selection</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Hourly Input */}
          {duration === LeaveDuration.HOURLY && (
              <div className="grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-100 dark:border-slate-700/50">
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">From</label>
                    <input type="time" value={startHour} onChange={e => setStartHour(e.target.value)} className={inputBaseClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">To</label>
                    <input type="time" value={endHour} onChange={e => setEndHour(e.target.value)} className={inputBaseClass} />
                  </div>
              </div>
          )}

          {/* Leave Types - EXPANDED */}
          <div>
            <label className={labelClass}>Leave Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                    LeaveType.VACATION, 
                    LeaveType.MEDICAL, 
                    LeaveType.PROFESSIONAL,
                    LeaveType.EXTRA_LEAVE,
                    LeaveType.UNPLANNED,
                    LeaveType.SICK_LEAVE,
                    LeaveType.SICK_DAY
                ].map((type) => (
                    <button
                        key={type}
                        type="button"
                        onClick={() => setLeaveType(type)}
                        className={`py-2.5 px-3 text-xs rounded-lg border transition-all font-medium truncate shadow-sm ${getLeaveTypeStyle(type)}`}
                    >
                        {type}
                    </button>
                ))}
            </div>
          </div>

        </form>

        <div className="p-6 pt-4 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3 shrink-0 bg-slate-50/50 dark:bg-slate-900/50 rounded-b-2xl">
             <button 
                type="button" 
                onClick={onClose}
                className="px-5 py-2.5 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors text-sm font-medium"
             >
                Cancel
             </button>
             <button 
                type="button"
                onClick={handleSubmit}
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-lg shadow-blue-500/30 transition-all text-sm font-bold flex items-center gap-2"
             >
                {isEditing ? <><Check className="w-4 h-4"/> Update</> : <><Check className="w-4 h-4"/> Confirm</>}
             </button>
        </div>
      </div>
    </div>
  );
};