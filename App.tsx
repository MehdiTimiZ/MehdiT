import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { Login } from './components/Login';
import { StatCard } from './components/StatCard';
import { OfflineList } from './components/OfflineList';
import { ShiftDistribution } from './components/ShiftDistribution';
import { QuickReport } from './components/QuickReport';
import { CalendarView } from './components/CalendarView';
import { Settings } from './components/Settings';
import { LeaveModal } from './components/LeaveModal';
import { UserProfileModal } from './components/UserProfileModal'; 
import { TeamList } from './components/TeamList';
import { SupportPage } from './components/SupportPage'; 
import { LogoutSuccess } from './components/LogoutSuccess'; 
import { Forum } from './components/Forum'; 
import { NewsFeed } from './components/NewsFeed'; 
import { NotificationModal } from './components/NotificationModal';
import { EventDetailsModal } from './components/EventDetailsModal';

import { 
  fetchDashboardStats, 
  fetchOfflineStaff, 
  fetchShiftDistribution, 
  fetchTeamMembers,
  createLeaveRequest,
  loginUser,
  fetchEvents,
  fetchNotifications,
  updateUserProfile,
  fetchPragueNews,
  calculateShiftDistribution 
} from './services/api';
import { 
  User, 
  DashboardStats, 
  OfflineStaff, 
  ShiftDistributionData, 
  AppState,
  TeamMember,
  LeaveType,
  CompanyEvent,
  LeaveDuration,
  Notification,
  NewsItem 
} from './types';
import { 
  Search, 
  Bell, 
  HelpCircle, 
  CheckCircle2, 
  Zap, 
  Coffee, 
  Plus,
  Check,
  User as UserIcon
} from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    isAuthenticated: false,
    user: null,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showLogoutPage, setShowLogoutPage] = useState(false);
  
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Apply Theme Side Effects
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Dashboard Data
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [offlineStaff, setOfflineStaff] = useState<OfflineStaff[]>([]);
  const [shiftData, setShiftData] = useState<ShiftDistributionData | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [holidays, setHolidays] = useState<CompanyEvent[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]); 
  const [allEvents, setAllEvents] = useState<CompanyEvent[]>([]); 

  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<TeamMember[]>([]);

  // Notification State
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  // Modal State
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveModalStartDay, setLeaveModalStartDay] = useState<number>(23);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  
  // Event Details State
  const [selectedEvent, setSelectedEvent] = useState<OfflineStaff | null>(null);
  const [editEventData, setEditEventData] = useState<OfflineStaff | null>(null);

  // Initial Data Load
  useEffect(() => {
    if (appState.isAuthenticated) {
      const loadData = async () => {
        const staffData = await fetchOfflineStaff();
        const statsData = await fetchDashboardStats(staffData.length);
        const shiftInfo = await calculateShiftDistribution(staffData); // Use dynamic calculation
        const teamData = await fetchTeamMembers();
        const eventsData = await fetchEvents();
        const notifData = await fetchNotifications();
        const newsData = await fetchPragueNews(); 
        
        setStats(statsData);
        setOfflineStaff(staffData);
        setShiftData(shiftInfo);
        setTeamMembers(teamData);
        setHolidays(eventsData.filter(e => e.isHoliday)); 
        setAllEvents(eventsData); 
        setNotifications(notifData);
        setNews(newsData);
      };

      loadData();
    }
  }, [appState.isAuthenticated]);

  // Handle Search Filtering
  useEffect(() => {
      if (searchQuery.trim().length > 0) {
          const results = teamMembers.filter(m => 
              m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
              m.role.toLowerCase().includes(searchQuery.toLowerCase())
          );
          setSearchResults(results);
      } else {
          setSearchResults([]);
      }
  }, [searchQuery, teamMembers]);

  const handleLogin = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      const user = await loginUser(email, password);
      setAppState({ isAuthenticated: true, user });
    } catch (error: any) {
      // Propagate error to Login component without logging to console to avoid noise
      throw error; 
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setAppState({ isAuthenticated: false, user: null });
    setShowLogoutPage(true);
    setActiveTab('dashboard');
  };

  const handleReturnToLogin = () => {
      setShowLogoutPage(false);
  };

  const handleUpdateProfile = async (updatedData: Partial<User>) => {
      if (appState.user) {
          const newUser = await updateUserProfile(appState.user.id, updatedData);
          setAppState(prev => ({ ...prev, user: newUser }));
      }
  };

  const markAllNotificationsRead = () => {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const navigateToCalendar = () => {
    setActiveTab('calendar');
  };

  const handleDashboardRequestLeave = () => {
      // 1. Switch to calendar tab
      setActiveTab('calendar');
      // 2. Open modal with slight delay to allow render
      setTimeout(() => {
          setLeaveModalStartDay(new Date().getDate());
          setEditEventData(null); // Clear edit mode
          setIsLeaveModalOpen(true);
      }, 100);
  };

  const handleOpenLeaveModal = (day: number = 23) => {
    setLeaveModalStartDay(day);
    setEditEventData(null); // Clear edit mode
    setIsLeaveModalOpen(true);
  };

  const handleSubmitLeave = async (type: LeaveType, duration: LeaveDuration, startIso: string, endIso: string, name: string, hours?: string) => {
    if (!appState.user) return;

    // If editing, delete original first (Simple Mock Logic)
    let currentStaff = [...offlineStaff];
    if (editEventData) {
        currentStaff = currentStaff.filter(s => s.id !== editEventData.id);
    }

    const newEntry = await createLeaveRequest(appState.user.id, name, type, duration, startIso, endIso, hours);
    const updatedStaff = [...currentStaff, newEntry];
    setOfflineStaff(updatedStaff);
    
    // Recalculate stats and distribution with new data
    const newStats = await fetchDashboardStats(updatedStaff.length);
    const newShiftData = await calculateShiftDistribution(updatedStaff);

    setStats(newStats);
    setShiftData(newShiftData);

    setTeamMembers(prev => prev.map(m => 
        m.name === name ? { ...m, status: 'leave' } : m
    ));
    
    // Clear edit state
    setEditEventData(null);
  };

  const handleNotificationClick = (notif: Notification) => {
      // Mark as read
      setNotifications(prev => prev.map(n => n.id === notif.id ? {...n, read: true} : n));
      // Show Pop-up
      setSelectedNotification(notif);
      // Close dropdown
      setShowNotifications(false);
  };

  // Event Action Handlers
  const handleEventClick = (event: OfflineStaff) => {
      setSelectedEvent(event);
  };

  const handleDeleteEvent = async (id: string) => {
      if (window.confirm("Are you sure you want to delete this request?")) {
          const updatedStaff = offlineStaff.filter(e => e.id !== id);
          setOfflineStaff(updatedStaff);
          setSelectedEvent(null);
          
          // Recalculate
          const newStats = await fetchDashboardStats(updatedStaff.length);
          const newShiftData = await calculateShiftDistribution(updatedStaff);
          setStats(newStats);
          setShiftData(newShiftData);
      }
  };

  const handleEditEvent = (event: OfflineStaff) => {
      setSelectedEvent(null); // Close details
      setEditEventData(event); // Set edit data
      setIsLeaveModalOpen(true); // Open form
  };

  const handleSearchResultClick = (member: TeamMember) => {
      // For now, just navigate to team tab. 
      // Could also open a profile modal if we had a dedicated one for viewing others.
      setActiveTab('team');
      setSearchQuery('');
  };

  // Render Flows
  if (showLogoutPage) {
      return <LogoutSuccess onReturnToLogin={handleReturnToLogin} />;
  }

  if (!appState.isAuthenticated) {
    return <Login onLogin={handleLogin} isLoading={isLoading} />;
  }

  // Common background classes based on theme
  const mainBgClass = isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900';
  const headerBgClass = isDarkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200';

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className={`flex min-h-screen ${mainBgClass} transition-colors duration-300`}>
      {/* Sidebar - Desktop */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={appState.user} 
        onLogout={handleLogout} 
        onEditProfile={() => setIsProfileModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pb-20 lg:pb-8 transition-colors duration-300 relative">
        {/* Header */}
        <header className={`sticky top-0 z-20 backdrop-blur-md border-b px-6 py-4 flex items-center justify-between transition-colors duration-300 ${headerBgClass}`}>
          
          <div className="lg:hidden flex items-center gap-2">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="text-white w-5 h-5" />
             </div>
             <span className="font-bold">CrewCover</span>
          </div>

          {/* Search Bar - Visible on Dashboard & Team Tabs */}
          {(activeTab === 'dashboard' || activeTab === 'team') ? (
            <div className="hidden md:flex relative w-96 z-50">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`} />
              <input 
                type="text" 
                placeholder="Search team members..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onBlur={() => setTimeout(() => setSearchQuery(''), 200)} // Delay hide to allow click
                className={`w-full border rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${isDarkMode ? 'bg-slate-800 border-slate-700 placeholder-slate-500 text-white' : 'bg-slate-100 border-slate-200 placeholder-slate-400 text-slate-900'}`}
              />
              
              {/* Search Results Dropdown */}
              {searchQuery && searchResults.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                      {searchResults.map(member => (
                          <div 
                            key={member.id}
                            onClick={() => handleSearchResultClick(member)}
                            className="p-3 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer transition-colors border-b border-slate-100 dark:border-slate-700/50 last:border-0"
                          >
                              <img src={member.avatar} alt={member.name} className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-600" />
                              <div className="flex-1 min-w-0">
                                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{member.name}</p>
                                  <p className="text-xs text-slate-500 truncate">{member.role}</p>
                              </div>
                              <span className={`w-2 h-2 rounded-full ${
                                  member.status === 'online' ? 'bg-emerald-500' : 
                                  member.status === 'busy' ? 'bg-amber-500' : 'bg-slate-400'
                              }`} />
                          </div>
                      ))}
                  </div>
              )}
            </div>
          ) : (
            <div className="hidden md:block"></div>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-4 relative">
            
            {/* Notifications Trigger */}
            <div className="relative z-40">
                <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className={`relative p-2 transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'}`}
                >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-transparent"></span>
                    )}
                </button>
            </div>

            <button 
              onClick={() => setActiveTab('support')}
              className={`p-2 transition-colors ${activeTab === 'support' ? 'text-blue-500' : (isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900')}`}
              title="Help & Support"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
            
            {/* Mobile User Avatar */}
            <div className="lg:hidden" onClick={() => setIsProfileModalOpen(true)}>
                <img src={appState.user?.avatar} className="w-8 h-8 rounded-full border border-slate-700" alt="Profile" />
            </div>
          </div>
        </header>

        {/* Dynamic Content Views */}
        
        {/* Support Page */}
        {activeTab === 'support' && (
            <SupportPage onBack={() => setActiveTab('dashboard')} />
        )}

        {/* Dashboard Content */}
        {activeTab === 'dashboard' && stats && shiftData && (
          <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Team Overview</h2>
                <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Real-time workforce availability for today</p>
              </div>
              <button 
                onClick={handleDashboardRequestLeave}
                className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-6 rounded-lg shadow-lg shadow-blue-900/20 flex items-center gap-2 transition-all active:scale-95 hover:shadow-xl hover:-translate-y-0.5"
              >
                <Plus className="w-5 h-5" />
                Request Leave
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
              <StatCard 
                title="Available Staff" 
                count={stats.available}
                icon={CheckCircle2}
                iconColor="text-emerald-500"
                iconBg={isDarkMode ? "bg-emerald-500/10" : "bg-emerald-100"}
                changeText="Stable"
                changeColor="text-emerald-500"
                statusLabel="Online (9AM - 5PM)"
              />
              <StatCard 
                title="Busy / In-Call" 
                count={stats.busy}
                icon={Zap}
                iconColor="text-amber-500"
                iconBg={isDarkMode ? "bg-amber-500/10" : "bg-amber-100"}
                changeText={stats.busyStatus}
                changeColor={isDarkMode ? "text-slate-400" : "text-slate-500"}
                statusLabel="On Queue"
              />
              <StatCard 
                title="Away / Leave" 
                count={stats.away}
                icon={Coffee}
                iconColor="text-rose-500"
                iconBg={isDarkMode ? "bg-rose-500/10" : "bg-rose-100"}
                changeText={`${stats.awayChange === 0 ? 'No change' : stats.awayChange}`}
                changeColor={isDarkMode ? "text-slate-400" : "text-slate-500"}
                statusLabel="Not Working"
              />
            </div>

            {/* Middle Row: Offline List & News Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 h-full">
                    <OfflineList staff={offlineStaff} onViewCalendar={navigateToCalendar} />
                </div>
                <div className="lg:col-span-1 h-full">
                     <NewsFeed news={news} events={allEvents} />
                </div>
            </div>

            {/* Bottom Row: Shift & Reports */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              <div className="lg:col-span-2">
                <ShiftDistribution data={shiftData} />
              </div>
              <div className="lg:col-span-1">
                <QuickReport />
              </div>
            </div>

          </div>
        )}

        {/* Calendar Content */}
        {activeTab === 'calendar' && (
            <CalendarView 
                offlineStaff={offlineStaff} 
                holidays={holidays}
                onRequestLeave={handleOpenLeaveModal} 
                onEventClick={handleEventClick}
            />
        )}
        
        {/* Team Management Content */}
        {activeTab === 'team' && (
            <TeamList 
                team={teamMembers} 
                currentUserRole={appState.user?.role || 'Team Member'} 
            />
        )}

        {/* Community Forum Content - NEW */}
        {activeTab === 'community' && appState.user && (
            <Forum user={appState.user} />
        )}

        {/* Settings Content */}
        {activeTab === 'settings' && appState.user && (
          <Settings 
            user={appState.user} 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme} 
          />
        )}

      </main>

      {/* Global Notification Backdrop and Dropdown */}
      {showNotifications && (
        <>
            <div className="fixed inset-0 z-30 cursor-default" onClick={() => setShowNotifications(false)}></div>
            <div className="fixed top-16 right-4 lg:right-8 z-40 w-80 bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-in fade-in slide-in-from-top-5 duration-200">
                <div className="p-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Notifications</h4>
                    {unreadCount > 0 && (
                        <button 
                            onClick={markAllNotificationsRead}
                            className="text-[10px] text-blue-500 hover:text-blue-400 font-medium flex items-center gap-1"
                        >
                            <Check className="w-3 h-3" /> Mark all read
                        </button>
                    )}
                </div>
                <div className="max-h-64 overflow-y-auto custom-scrollbar">
                    {notifications.length === 0 ? (
                        <div className="p-4 text-center text-xs text-slate-500">No new notifications</div>
                    ) : (
                        notifications.map(n => (
                            <div 
                                key={n.id} 
                                onClick={() => handleNotificationClick(n)}
                                className={`p-3 border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors cursor-pointer ${!n.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}`}
                            >
                                <div className="flex justify-between items-start mb-0.5">
                                    <p className={`text-xs font-bold ${!n.read ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white'}`}>{n.title}</p>
                                    {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>}
                                </div>
                                <p className="text-xs text-slate-600 dark:text-slate-400 truncate">{n.message}</p>
                                <span className="text-[10px] text-slate-400 mt-1 block">{n.time}</span>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
      )}

      {/* Modals */}
      <LeaveModal 
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
        onSubmit={handleSubmitLeave}
        initialStartDay={leaveModalStartDay}
        currentUser={appState.user}
        teamMembers={teamMembers}
        editData={editEventData}
      />

      {/* View/Edit/Delete Modal */}
      {selectedEvent && (
          <EventDetailsModal 
             event={selectedEvent}
             currentUser={appState.user}
             onClose={() => setSelectedEvent(null)}
             onDelete={handleDeleteEvent}
             onEdit={handleEditEvent}
          />
      )}

      {appState.user && (
        <UserProfileModal 
            isOpen={isProfileModalOpen}
            onClose={() => setIsProfileModalOpen(false)}
            user={appState.user}
            onUpdate={handleUpdateProfile}
        />
      )}

      {selectedNotification && (
          <NotificationModal 
             notification={selectedNotification}
             onClose={() => setSelectedNotification(null)}
          />
      )}

      {/* Mobile Bottom Nav */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;