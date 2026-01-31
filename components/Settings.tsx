import React, { useState, useEffect } from 'react';
import { User, UserRole, Announcement, CompanyEvent } from '../types';
import { Moon, Sun, Bell, Calendar, Plus, Trash2, Megaphone, MapPin, Clock, Send, Loader2 } from 'lucide-react';
import { fetchAnnouncements, createAnnouncement, fetchEvents, createEvent } from '../services/api';

interface SettingsProps {
  user: User;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const EVENT_LOCATIONS = [
    "Main Conference Room A",
    "Conference Room B (Huddle)",
    "Cafeteria",
    "Prague Office HQ",
    "Online / Remote",
    "Off-site Location"
];

export const Settings: React.FC<SettingsProps> = ({ user, isDarkMode, toggleTheme }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [events, setEvents] = useState<CompanyEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  // Form States
  const [showAnnounceForm, setShowAnnounceForm] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);
  
  // Announce Fields
  const [newAnnounceTitle, setNewAnnounceTitle] = useState('');
  const [newAnnounceMsg, setNewAnnounceMsg] = useState('');
  const [newAnnounceType, setNewAnnounceType] = useState<'info'|'alert'|'success'>('info');
  const [newAnnouncePriority, setNewAnnouncePriority] = useState<'Normal'|'High'|'Low'>('Normal');
  const [newAnnounceTarget, setNewAnnounceTarget] = useState('');
  const [announceSendEmail, setAnnounceSendEmail] = useState(false);

  // Event Fields
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState('');
  const [newEventTime, setNewEventTime] = useState('');
  const [newEventLocation, setNewEventLocation] = useState('');
  const [newEventOrganizer, setNewEventOrganizer] = useState('');
  const [newEventDesc, setNewEventDesc] = useState('');
  const [eventSendEmail, setEventSendEmail] = useState(false);

  const isAdmin = user.role === UserRole.ADMIN;

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [fetchedAnnouncements, fetchedEvents] = await Promise.all([
        fetchAnnouncements(),
        fetchEvents()
      ]);
      setAnnouncements(fetchedAnnouncements);
      setEvents(fetchedEvents);
      setLoading(false);
    };
    loadData();
  }, []);

  const handleCreateAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAnnounceTitle || !newAnnounceMsg) return;

    setProcessing(true);
    try {
        const created = await createAnnouncement({
          title: newAnnounceTitle,
          message: newAnnounceMsg,
          author: user.name,
          type: newAnnounceType,
          priority: newAnnouncePriority,
          targetDept: newAnnounceTarget || 'All Departments'
        }, announceSendEmail);

        setAnnouncements([created, ...announcements]);
        
        if (announceSendEmail) {
            alert("Announcement posted and email notifications sent to the team.");
        }

        // Reset
        setShowAnnounceForm(false);
        setNewAnnounceTitle('');
        setNewAnnounceMsg('');
        setAnnounceSendEmail(false);
        setNewAnnounceTarget('');
    } finally {
        setProcessing(false);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle || !newEventDate) return;

    setProcessing(true);
    try {
        // Format date nicely for display since api expects string
        const dateObj = new Date(newEventDate);
        const displayDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

        const created = await createEvent({
          title: newEventTitle,
          date: displayDate, // Send formatted string
          time: newEventTime,
          location: newEventLocation,
          description: newEventDesc,
          organizer: newEventOrganizer
        }, eventSendEmail);

        setEvents([created, ...events]);
        
        if (eventSendEmail) {
            alert("Event created and email invitations sent to the team.");
        }

        // Reset
        setShowEventForm(false);
        setNewEventTitle('');
        setNewEventDate('');
        setNewEventTime('');
        setNewEventLocation('');
        setNewEventDesc('');
        setNewEventOrganizer('');
        setEventSendEmail(false);
    } finally {
        setProcessing(false);
    }
  };

  // Helper styles - Harmonized with LeaveModal
  // Light mode: bg-slate-50, border-slate-200, text-slate-900
  // Dark mode: bg-slate-900, border-slate-700, text-white
  const inputClass = "w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 outline-none transition-all placeholder-slate-400 text-sm";
  const labelClass = "block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wide";

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 max-w-5xl mx-auto">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold mb-2 text-slate-900 dark:text-white">Settings & Preferences</h2>
        <p className="text-slate-500 dark:text-slate-400">Customize your experience and view company updates.</p>
      </div>

      {/* Theme Settings */}
      <section className="rounded-xl border p-6 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
        <h3 className="text-lg font-bold mb-4 text-slate-900 dark:text-white">Appearance</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
              {isDarkMode ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
            </div>
            <div>
              <p className="font-medium text-slate-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              </p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
              isDarkMode ? 'bg-indigo-600' : 'bg-slate-200'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isDarkMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Announcements Section */}
      <section className="rounded-xl border overflow-hidden bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-white dark:bg-slate-800">
            <div className="flex items-center gap-3">
                <Megaphone className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Announcements</h3>
            </div>
            {isAdmin && (
                <button 
                    onClick={() => setShowAnnounceForm(!showAnnounceForm)}
                    className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Post New
                </button>
            )}
        </div>

        {/* Admin Post Form */}
        {showAnnounceForm && isAdmin && (
            <form onSubmit={handleCreateAnnouncement} className="p-6 border-b bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700">
                <div className="grid gap-4">
                    <div>
                        <label className={labelClass}>Title</label>
                        <input 
                            type="text" 
                            placeholder="Announcement Title"
                            value={newAnnounceTitle}
                            onChange={e => setNewAnnounceTitle(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Message</label>
                        <textarea 
                            placeholder="Message content..."
                            value={newAnnounceMsg}
                            onChange={e => setNewAnnounceMsg(e.target.value)}
                            rows={3}
                            className={inputClass}
                        />
                    </div>
                    
                    {/* Optional Fields */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Type</label>
                            <select 
                                value={newAnnounceType} 
                                onChange={(e: any) => setNewAnnounceType(e.target.value)}
                                className={inputClass}
                            >
                                <option value="info">Info Type</option>
                                <option value="alert">Alert (Outage)</option>
                                <option value="success">Success</option>
                            </select>
                        </div>
                        <div>
                            <label className={labelClass}>Priority</label>
                            <select 
                                value={newAnnouncePriority} 
                                onChange={(e: any) => setNewAnnouncePriority(e.target.value)}
                                className={inputClass}
                            >
                                <option value="Normal">Normal Priority</option>
                                <option value="High">High Priority</option>
                                <option value="Low">Low Priority</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-2">
                        <div className="w-full sm:w-1/2">
                            <label className={labelClass}>Target Dept (Optional)</label>
                            <input 
                                type="text"
                                placeholder="All Departments"
                                value={newAnnounceTarget}
                                onChange={e => setNewAnnounceTarget(e.target.value)}
                                className={inputClass}
                            />
                        </div>

                        <div className="flex items-center gap-4 w-full sm:w-auto justify-end pt-5">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    checked={announceSendEmail}
                                    onChange={e => setAnnounceSendEmail(e.target.checked)}
                                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Notify Team</span>
                            </label>
                            
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="bg-green-600 hover:bg-green-500 text-white px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 disabled:opacity-50"
                            >
                                {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                Publish
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        )}

        <div className="divide-y divide-slate-200 dark:divide-slate-700 max-h-96 overflow-y-auto">
            {loading ? (
                <div className="p-8 text-center text-slate-500">Loading updates...</div>
            ) : announcements.length === 0 ? (
                <div className="p-8 text-center text-slate-500">No active announcements.</div>
            ) : (
                announcements.map(ann => (
                    <div key={ann.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-lg text-slate-900 dark:text-white">{ann.title}</h4>
                            <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                                ann.type === 'alert' ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' :
                                ann.type === 'success' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' :
                                'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                            }`}>{ann.type}</span>
                        </div>
                        <p className="text-sm mb-3 text-slate-600 dark:text-slate-300">{ann.message}</p>
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <div className="flex gap-4">
                                <span>Posted by {ann.author}</span>
                                {ann.targetDept && <span>To: {ann.targetDept}</span>}
                            </div>
                            <span>{ann.date}</span>
                        </div>
                    </div>
                ))
            )}
        </div>
      </section>

      {/* Events Section */}
      <section className="rounded-xl border overflow-hidden bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center bg-white dark:bg-slate-800">
            <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upcoming Events</h3>
            </div>
            {isAdmin && (
                <button 
                    onClick={() => setShowEventForm(!showEventForm)}
                    className="text-sm bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-2 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Add Event
                </button>
            )}
        </div>

        {/* Admin Event Form */}
        {showEventForm && isAdmin && (
            <form onSubmit={handleCreateEvent} className="p-6 border-b bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div className="col-span-2">
                        <label className={labelClass}>Event Title</label>
                        <input 
                            type="text" 
                            placeholder="Annual Team Meeting"
                            value={newEventTitle}
                            onChange={e => setNewEventTitle(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    
                    <div>
                        <label className={labelClass}>Date</label>
                        <input 
                            type="date" 
                            value={newEventDate}
                            onChange={e => setNewEventDate(e.target.value)}
                            className={inputClass}
                            required
                        />
                    </div>
                    
                    <div>
                        <label className={labelClass}>Time</label>
                        <input 
                            type="time" 
                            value={newEventTime}
                            onChange={e => setNewEventTime(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    
                    <div className="col-span-2">
                        <label className={labelClass}>Location</label>
                        <select 
                            value={newEventLocation} 
                            onChange={(e: any) => setNewEventLocation(e.target.value)}
                            className={inputClass}
                        >
                            <option value="">Select Location</option>
                            {EVENT_LOCATIONS.map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                            <option value="Other">Other (Specify in Description)</option>
                        </select>
                    </div>
                    
                    {/* Extra Fields */}
                    <div>
                        <label className={labelClass}>Organizer</label>
                        <input 
                            type="text" 
                            placeholder="Optional"
                            value={newEventOrganizer}
                            onChange={e => setNewEventOrganizer(e.target.value)}
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Description</label>
                        <textarea 
                            placeholder="Short Description (Optional)"
                            value={newEventDesc}
                            onChange={e => setNewEventDesc(e.target.value)}
                            rows={1}
                            className={inputClass}
                        />
                    </div>
                </div>
                <div className="flex justify-between items-center pt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="checkbox" 
                            checked={eventSendEmail}
                            onChange={e => setEventSendEmail(e.target.checked)}
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Notify Team & Calendar</span>
                    </label>

                    <button 
                        type="submit" 
                        disabled={processing}
                        className="bg-green-600 hover:bg-green-500 text-white px-6 py-2.5 rounded-lg font-medium flex items-center gap-2 disabled:opacity-50"
                    >
                         {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Calendar className="w-4 h-4" />}
                         Save Event
                    </button>
                </div>
            </form>
        )}

        <div className="p-6 grid gap-4 sm:grid-cols-2">
            {loading ? (
                <div className="col-span-2 text-center text-slate-500">Loading events...</div>
            ) : events.length === 0 ? (
                <div className="col-span-2 text-center text-slate-500">No upcoming events.</div>
            ) : (
                events.map(event => (
                    <div key={event.id} className="p-4 rounded-lg border flex items-start gap-4 transition-colors bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-500">
                        <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-indigo-500/20 text-indigo-400' : 'bg-indigo-100 text-indigo-600'}`}>
                            <Calendar className="w-6 h-6" />
                        </div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">{event.title}</h4>
                            <div className="mt-2 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{event.date} • {event.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span>{event.location}</span>
                                </div>
                                {event.organizer && <p className="text-xs text-slate-500 mt-1">Org: {event.organizer}</p>}
                            </div>
                        </div>
                    </div>
                ))
            )}
        </div>
      </section>

    </div>
  );
};