export enum UserRole {
  ADMIN = 'Administrator',
  USER = 'Team Member',
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  department?: string;
  status?: 'online' | 'busy' | 'offline' | 'leave';
  phone?: string;
  bio?: string;
  receiveEmails?: boolean;
}

export enum LeaveType {
  VACATION = 'Vacation',
  MEDICAL = 'Medical',
  PROFESSIONAL = 'Professional',
  EXTRA_LEAVE = 'Extra Leave',
  UNPLANNED = 'Unplanned Leave',
  SICK_LEAVE = 'Sick Leave',
  SICK_DAY = 'Sick Day'
}

export enum LeaveDuration {
  FULL_DAY = 'Full Day',
  HALF_DAY_AM = 'Half Day (AM)',
  HALF_DAY_PM = 'Half Day (PM)',
  HOURLY = 'Hourly',
}

export interface OfflineStaff {
  id: string;
  userId: string; 
  name: string;
  role: string;
  avatar: string;
  leaveType: LeaveType;
  duration: LeaveDuration; 
  hours?: string; 
  dateRange: string; // Display string (e.g. "Oct 23 - Oct 25")
  startDate: string; // ISO String YYYY-MM-DD
  endDate: string;   // ISO String YYYY-MM-DD
  note?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string;
  status: 'online' | 'offline' | 'busy' | 'leave';
  department: string;
  joinDate: string;
}

export interface DashboardStats {
  available: number;
  availableChange: number;
  busy: number;
  busyStatus: string;
  away: number;
  awayChange: number;
}

export interface ShiftDistributionData {
  morning: number; // 09:00 - 12:00
  midday: number;  // 12:00 - 14:00
  afternoon: number; // 14:00 - 17:00
  totalStaff: number;
}

export interface AppState {
  isAuthenticated: boolean;
  user: User | null;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  date: string;
  author: string;
  type: 'info' | 'alert' | 'success';
  priority?: 'High' | 'Normal' | 'Low';
  targetDept?: string;
}

export interface CompanyEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description?: string;
  organizer?: string;
  isHoliday?: boolean; 
  category?: 'work' | 'local';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'announcement' | 'absence' | 'forum';
  read: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  imageUrl?: string;
  date: string;
  url: string;
}

export interface ForumComment {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
}

export interface ForumPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  timestamp: string;
  likes: string[];
  comments: ForumComment[];
}