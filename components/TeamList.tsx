import React, { useState, useMemo } from 'react';
import { TeamMember, UserRole } from '../types';
import { Search, Mail, Shield, UserCircle, Filter, Trash2, ArrowUpCircle } from 'lucide-react';
import { deleteUser, updateUserRole } from '../services/api';

interface TeamListProps {
  team: TeamMember[];
  currentUserRole: UserRole | string;
}

export const TeamList: React.FC<TeamListProps> = ({ team, currentUserRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [localTeam, setLocalTeam] = useState(team);

  // Sync props to state if props change (re-fetch)
  React.useEffect(() => {
      setLocalTeam(team);
  }, [team]);

  // Extract unique departments for filter dropdown
  const departments = useMemo(() => {
    return Array.from(new Set(localTeam.map(t => t.department))).sort();
  }, [localTeam]);

  const filteredTeam = localTeam.filter(member => {
    const matchesSearch = 
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.role.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || member.status === statusFilter;
    const matchesDept = deptFilter === 'all' || member.department === deptFilter;

    return matchesSearch && matchesStatus && matchesDept;
  });

  const handleDeleteUser = async (id: string, name: string) => {
      // Using the proven User Service for deletion
      if (window.confirm(`Are you sure you want to remove ${name} from the platform? This action is irreversible.`)) {
          await deleteUser(id);
          setLocalTeam(prev => prev.filter(m => m.id !== id));
      }
  };

  const handlePromoteUser = async (id: string, name: string) => {
      // Using the proven User Service for role updates
      if (window.confirm(`Are you sure you want to promote ${name} to Administrator? They will have full access.`)) {
          await updateUserRole(id, UserRole.ADMIN);
          // Optimistically update UI
          setLocalTeam(prev => prev.map(m => m.id === id ? {...m, role: UserRole.ADMIN} : m));
      }
  };

  const handleMessage = (email: string) => {
      window.location.href = `mailto:${email}`;
  };

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'online': return 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]';
          case 'busy': return 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]';
          case 'offline': return 'bg-slate-400';
          case 'leave': return 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]';
          default: return 'bg-slate-400';
      }
  };

  const getStatusText = (status: string) => {
      switch(status) {
          case 'online': return 'text-emerald-600 dark:text-emerald-400';
          case 'busy': return 'text-amber-600 dark:text-amber-400';
          case 'offline': return 'text-slate-500 dark:text-slate-400';
          case 'leave': return 'text-rose-600 dark:text-rose-400';
          default: return 'text-slate-500';
      }
  };

  const isAdmin = currentUserRole === UserRole.ADMIN;
  
  // Shared styles for light/dark mode compatibility
  const inputClass = "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 shadow-sm";
  const selectClass = "w-full appearance-none bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-4 pr-10 py-2.5 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
        
      {/* Header & Filter */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
            <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-1">Team Directory</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Manage roles, view status, and contact members</p>
            </div>
        </div>

        {/* Search and Filters Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                    type="text" 
                    placeholder="Search by name or role..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={inputClass}
                />
            </div>
            
            <div className="flex gap-4">
                <div className="relative min-w-[140px]">
                    <select 
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className={selectClass}
                    >
                        <option value="all">All Status</option>
                        <option value="online">Online</option>
                        <option value="busy">Busy</option>
                        <option value="offline">Offline</option>
                        <option value="leave">On Leave</option>
                    </select>
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>

                <div className="relative min-w-[160px]">
                    <select 
                        value={deptFilter}
                        onChange={(e) => setDeptFilter(e.target.value)}
                        className={selectClass}
                    >
                        <option value="all">All Departments</option>
                        {departments.map(dept => (
                            <option key={dept} value={dept}>{dept}</option>
                        ))}
                    </select>
                    <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
            </div>
        </div>
      </div>

      {/* Grid */}
      <div className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
         <div className="overflow-x-auto">
             <table className="w-full text-left border-collapse">
                 <thead>
                     <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                         <th className="px-6 py-4">Employee</th>
                         <th className="px-6 py-4">Status</th>
                         <th className="px-6 py-4">Department</th>
                         <th className="px-6 py-4 hidden md:table-cell">Joined</th>
                         <th className="px-6 py-4 text-right">Actions</th>
                     </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                     {filteredTeam.map((member) => (
                         <tr key={member.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors group">
                             <td className="px-6 py-4">
                                 <div className="flex items-center gap-3">
                                     <div className="relative">
                                         <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-slate-600 shadow-sm" />
                                         {member.role === 'Administrator' && (
                                             <div className="absolute -top-1 -right-1 bg-blue-600 text-white p-0.5 rounded-full border-2 border-white dark:border-slate-800 shadow-sm" title="Admin">
                                                 <Shield className="w-2.5 h-2.5" />
                                             </div>
                                         )}
                                     </div>
                                     <div>
                                         <div className="font-semibold text-slate-900 dark:text-white text-sm">{member.name}</div>
                                         <div className="text-xs text-slate-500 dark:text-slate-400">{member.role}</div>
                                     </div>
                                 </div>
                             </td>
                             <td className="px-6 py-4">
                                 <div className="flex items-center gap-2">
                                     <div className={`w-2 h-2 rounded-full ${getStatusColor(member.status)}`}></div>
                                     <span className={`text-sm font-medium capitalize ${getStatusText(member.status)}`}>
                                         {member.status}
                                     </span>
                                 </div>
                             </td>
                             <td className="px-6 py-4">
                                 <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                     {member.department}
                                 </span>
                             </td>
                             <td className="px-6 py-4 hidden md:table-cell">
                                 <span className="text-sm text-slate-500 dark:text-slate-400">{member.joinDate}</span>
                             </td>
                             <td className="px-6 py-4 text-right">
                                 <div className="flex items-center justify-end gap-2">
                                     <button 
                                        onClick={() => handleMessage(member.email)}
                                        className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors" 
                                        title="Message"
                                     >
                                         <Mail className="w-4 h-4" />
                                     </button>
                                     <button className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 rounded-lg transition-colors" title="View Profile">
                                         <UserCircle className="w-4 h-4" />
                                     </button>
                                     
                                     {/* Admin Only Actions - Controlled by User Service Logic */}
                                     {isAdmin && (
                                        <>
                                            {member.role !== UserRole.ADMIN && (
                                                <button
                                                    onClick={() => handlePromoteUser(member.id, member.name)}
                                                    className="p-2 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 rounded-lg transition-colors"
                                                    title="Promote to Admin"
                                                >
                                                    <ArrowUpCircle className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button 
                                                onClick={() => handleDeleteUser(member.id, member.name)}
                                                className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-lg transition-colors" 
                                                title="Delete User"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </>
                                     )}
                                 </div>
                             </td>
                         </tr>
                     ))}
                 </tbody>
             </table>
         </div>
         {filteredTeam.length === 0 && (
             <div className="p-12 text-center text-slate-500 dark:text-slate-400">
                 <p className="text-lg font-medium mb-1">No team members found</p>
                 <p className="text-sm">Try adjusting your filters or search terms.</p>
             </div>
         )}
      </div>
    </div>
  );
};