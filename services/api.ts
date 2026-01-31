import { DashboardStats, OfflineStaff, ShiftDistributionData, LeaveType, User, UserRole, Announcement, CompanyEvent, TeamMember, LeaveDuration, Notification, NewsItem, ForumPost, ForumComment } from '../types';

// Mock Data Stores (still used for initial seed data)
let MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'System Maintenance', message: 'Scheduled server maintenance this Sunday at 2:00 AM EST.', date: 'Oct 20, 2023', author: 'System Admin', type: 'alert' },
  { id: '2', title: 'Q4 Targets Achieved', message: 'Great job everyone! We have hit our Q4 targets.', date: 'Oct 18, 2023', author: 'Alex Rivera', type: 'success' }
];

const CZ_HOLIDAYS: CompanyEvent[] = [
  { id: 'h1', title: 'Independent Czechoslovak State Day', date: 'Oct 28, 2023', time: 'All Day', location: 'Czech Republic', isHoliday: true },
  { id: 'h2', title: 'Struggle for Freedom and Democracy Day', date: 'Nov 17, 2023', time: 'All Day', location: 'Czech Republic', isHoliday: true },
  { id: 'h3', title: 'Christmas Eve', date: 'Dec 24, 2023', time: 'All Day', location: 'Czech Republic', isHoliday: true },
];

let MOCK_EVENTS: CompanyEvent[] = [
  ...CZ_HOLIDAYS,
  { id: '1', title: 'Monthly Town Hall', date: 'Oct 25, 2023', time: '10:00 AM', location: 'Main Conference Room A', category: 'work' },
  { id: '2', title: 'Halloween Team Lunch', date: 'Oct 31, 2023', time: '12:30 PM', location: 'Cafeteria', category: 'work' },
  // Local Prague Events
  { id: 'l1', title: 'Prague Coffee Festival', date: 'Oct 21, 2023', time: '09:00 AM', location: 'Holešovice Market', category: 'local' },
  { id: 'l2', title: 'Signal Festival (Light Art)', date: 'Oct 24, 2023', time: '07:00 PM', location: 'Prague City Center', category: 'local' },
  { id: 'l3', title: 'Farmer\'s Market at Náplavka', date: 'Oct 28, 2023', time: '08:00 AM', location: 'Rašínovo nábřeží', category: 'local' }
];

let MOCK_OFFLINE_STAFF: OfflineStaff[] = [
  {
    id: 's1',
    userId: 's1',
    name: 'Sarah Johnson',
    role: 'Senior Support Lead',
    avatar: 'https://picsum.photos/id/101/200/200',
    leaveType: LeaveType.VACATION,
    duration: LeaveDuration.FULL_DAY,
    dateRange: 'Oct 23 - Oct 27',
    startDate: '2023-10-23',
    endDate: '2023-10-27'
  },
  {
    id: 's2',
    userId: 's2',
    name: 'Michael Chen',
    role: 'Technical Specialist',
    avatar: 'https://picsum.photos/id/11/200/200',
    leaveType: LeaveType.MEDICAL,
    duration: LeaveDuration.FULL_DAY,
    dateRange: 'Oct 23',
    startDate: '2023-10-23',
    endDate: '2023-10-23'
  },
];

const DEFAULT_TEAM: TeamMember[] = [
  { id: 'u1', name: 'Alex Rivera', email: 'alex@crewcover.com', role: 'Administrator', avatar: 'https://picsum.photos/id/64/200/200', status: 'online', department: 'Management', joinDate: 'Jan 2020' },
  { id: 's1', name: 'Sarah Johnson', email: 'sarah@crewcover.com', role: 'Senior Support Lead', avatar: 'https://picsum.photos/id/101/200/200', status: 'leave', department: 'Support', joinDate: 'Mar 2021' },
  { id: 's2', name: 'Michael Chen', email: 'mike@crewcover.com', role: 'Technical Specialist', avatar: 'https://picsum.photos/id/11/200/200', status: 'leave', department: 'Engineering', joinDate: 'Jun 2021' },
  { id: 't1', name: 'David Park', email: 'david@crewcover.com', role: 'Frontend Dev', avatar: 'https://picsum.photos/id/33/200/200', status: 'online', department: 'Engineering', joinDate: 'Aug 2022' },
];

let MOCK_NEWS: NewsItem[] = [
    {
        id: 'n1',
        title: 'New Metro Line D Construction Update',
        summary: 'Construction on the new metro line continues with excavation works at Pankrác station proceeding ahead of schedule.',
        source: 'Prague Morning',
        date: '2 hours ago',
        url: 'https://www.praguemorning.cz',
        imageUrl: 'https://images.unsplash.com/photo-1519677100203-a9280dac049c?auto=format&fit=crop&q=80&w=300&h=200'
    },
    {
        id: 'n2',
        title: 'Prague Ranked Best City for Expats 2023',
        summary: 'A new survey highlights Prague\'s work-life balance and public transport system as top factors for international workers.',
        source: 'Prague Morning',
        date: '5 hours ago',
        url: 'https://www.praguemorning.cz'
    },
    {
        id: 'n3',
        title: 'Weekend Weather: Sunny Spells Expected',
        summary: 'Prepare for a beautiful autumn weekend with temperatures reaching up to 18°C in the capital.',
        source: 'Local Meteo',
        date: '1 day ago',
        url: 'https://www.chmi.cz'
    }
];

// --- Database Simulation (LocalStorage) ---

const USERS_KEY = 'crewcover_users';
const FORUM_KEY = 'crewcover_forum_posts';

// Helper to get users from "DB"
const getStoredUsers = (): any[] => {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : [];
};

// Helper to save users to "DB"
const saveUser = (user: any) => {
    const users = getStoredUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const getStoredForumPosts = (): ForumPost[] => {
    const stored = localStorage.getItem(FORUM_KEY);
    if (stored) return JSON.parse(stored);
    
    // Initial Seed for Forum
    const seed: ForumPost[] = [
        {
            id: 'fp1',
            authorId: 'u1',
            authorName: 'Alex Rivera',
            authorAvatar: 'https://picsum.photos/id/64/200/200',
            content: 'Has anyone tried the new coffee machine in the break room? @Sarah Johnson mentioned it was tricky to use.',
            timestamp: 'Oct 23, 09:30 AM',
            likes: ['s1'],
            comments: [
                {
                    id: 'c1',
                    authorId: 's1',
                    authorName: 'Sarah Johnson',
                    authorAvatar: 'https://picsum.photos/id/101/200/200',
                    content: 'Yes! You have to hold the button for 3 seconds, not just press it.',
                    timestamp: 'Oct 23, 09:35 AM'
                }
            ]
        }
    ];
    localStorage.setItem(FORUM_KEY, JSON.stringify(seed));
    return seed;
};

// --- Notification Services ---

export const sendNotificationEmail = async (subject: string, message: string, recipients: string = 'All Team'): Promise<boolean> => {
    console.log(`%c[Email Service] %cSending email to [${recipients}]`, 'color: #22c55e; font-weight: bold;', 'color: #cbd5e1;');
    console.log(`%cSubject: ${subject}`, 'color: #94a3b8;');
    console.log(`Body: ${message}`);
    
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(true);
        }, 500);
    });
};

// --- Auth Services ---

export const loginUser = async (email: string, password: string): Promise<User> => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      const normalizedEmail = email.toLowerCase().trim();
      
      // 1. Check local storage first (Real Registered Users)
      const users = getStoredUsers();
      const foundUser = users.find((u: any) => u.email.toLowerCase() === normalizedEmail);

      if (foundUser) {
          if (foundUser.password !== password) {
             reject(new Error("Incorrect password"));
             return;
          }

          const { password: _, ...userProfile } = foundUser; // Remove password from object
          
          // Security Notification
          await sendNotificationEmail(
              "Security Alert: New Login Detected", 
              `We noticed a new login for your account ${userProfile.email} on ${new Date().toLocaleString()}.`,
              userProfile.email
          );

          resolve(userProfile);
          return;
      }

      // 2. Fallback for Demo Admin (If they haven't registered yet manually for demo purposes)
      if (normalizedEmail === 'admin@crewcover.com' && password === 'admin123') {
          resolve({
            id: 'u1',
            name: 'Alex Rivera (Admin)',
            email: 'admin@crewcover.com',
            role: UserRole.ADMIN,
            avatar: 'https://picsum.photos/id/64/200/200',
            department: 'Management',
            phone: '+1 (555) 0123-4567',
            bio: 'Focused on team efficiency and system uptime.',
            receiveEmails: true
          });
          return;
      }
      
      // If user not found in DB or hardcoded demo list
      if (!foundUser) {
        reject(new Error("User not found"));
        return;
      }

      reject(new Error("Service unavailable"));
    }, 800);
  });
};

export const signupUser = async (email: string, password: string): Promise<User> => {
    return new Promise(async (resolve, reject) => {
        // Wait for async email simulation
        const normalizedEmail = email.toLowerCase().trim();
        const users = getStoredUsers();
        if (users.find((u: any) => u.email.toLowerCase() === normalizedEmail)) {
            reject(new Error("User already exists"));
            return;
        }

        // Rule: The FIRST user registered in the database is the ADMIN.
        // Subsequent users are standard users.
        const isFirstUser = users.length === 0;
        const assignedRole = isFirstUser ? UserRole.ADMIN : UserRole.USER;

        const newUser = {
            id: Math.random().toString(36).substr(2, 9),
            name: normalizedEmail.split('@')[0],
            email: normalizedEmail,
            password, // Storing password in plain text only for this frontend demo
            role: assignedRole,
            avatar: `https://ui-avatars.com/api/?name=${normalizedEmail}&background=random`,
            department: 'Unassigned',
            receiveEmails: true,
            joinDate: new Date().toLocaleDateString()
        };

        // Send Welcome Email
        await sendNotificationEmail(
            "Welcome to Prague Live!", 
            `Thanks for joining. Your role is: ${assignedRole}.`,
            normalizedEmail
        );

        saveUser(newUser);
        const { password: _, ...userProfile } = newUser;
        resolve(userProfile);
    });
};

export const updateUserRole = async (userId: string, newRole: UserRole): Promise<void> => {
    return new Promise((resolve) => {
        const users = getStoredUsers();
        const index = users.findIndex((u: any) => u.id === userId);
        if (index !== -1) {
            users[index].role = newRole;
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        }
        resolve();
    });
};

// USER SERVICE: DELETE ACTION
export const deleteUser = async (userId: string): Promise<void> => {
    return new Promise((resolve) => {
        // Immediate local storage update
        const users = getStoredUsers();
        const filtered = users.filter((u: any) => u.id !== userId);
        localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
        
        // Simulate network delay for UI feedback
        setTimeout(() => {
            resolve();
        }, 300);
    });
};

export const resetPassword = async (email: string, newPassword?: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        setTimeout(async () => {
             const users = getStoredUsers();
             const index = users.findIndex((u: any) => u.email.toLowerCase() === email.toLowerCase());

             if (index === -1) {
                 reject(new Error("Email not found"));
                 return;
             }
             
             if (newPassword) {
                 // Actually change the password
                 users[index].password = newPassword;
                 localStorage.setItem(USERS_KEY, JSON.stringify(users));
                 await sendNotificationEmail("Password Changed", "Your password was successfully updated.", email);
             } else {
                 // Just send the link
                 await sendNotificationEmail("Password Reset Request", "Click here to reset your password: [LINK]", email);
             }
             resolve();
        }, 800);
    });
};

export const updateUserProfile = async (userId: string, data: Partial<User>): Promise<User> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Update in "DB"
            const users = getStoredUsers();
            const index = users.findIndex((u: any) => u.id === userId);
            
            let updatedUserObj = {
                id: userId,
                name: data.name || 'Updated User',
                email: data.email || 'user@example.com',
                avatar: data.avatar || 'https://picsum.photos/id/32/200/200',
                role: (data.role as UserRole) || UserRole.USER,
                department: data.department || 'General',
                phone: data.phone || '',
                bio: data.bio || '',
                receiveEmails: data.receiveEmails ?? true
            };

            if (index !== -1) {
                // Merge existing user data with updates
                const mergedUser = { ...users[index], ...data };
                users[index] = mergedUser;
                localStorage.setItem(USERS_KEY, JSON.stringify(users));
                
                // Remove password before returning to frontend
                const { password, ...cleanUser } = mergedUser;
                updatedUserObj = cleanUser;
            }

            // Real-time resolution: returning the object exactly as saved in DB (minus pwd)
            resolve(updatedUserObj);
        }, 500);
    });
};

// --- Data Services ---

export const fetchDashboardStats = async (offlineCount: number): Promise<DashboardStats> => {
  // combine mock team with real registered users for stats
  const registeredUsers = getStoredUsers().map((u: any) => ({
      ...u,
      status: 'online' // default status for new users
  }));
  const allStaff = [...DEFAULT_TEAM, ...registeredUsers];
  
  const TOTAL_STAFF = allStaff.length + 10; 
  const busy = allStaff.filter((m: any) => m.status === 'busy').length;
  const available = TOTAL_STAFF - offlineCount - busy;
  
  return {
    available: available,
    availableChange: 0,
    busy: busy,
    busyStatus: 'Stable',
    away: offlineCount,
    awayChange: 0,
  };
};

export const fetchOfflineStaff = async (): Promise<OfflineStaff[]> => {
  return new Promise(resolve => setTimeout(() => resolve([...MOCK_OFFLINE_STAFF]), 300));
};

export const fetchTeamMembers = async (): Promise<TeamMember[]> => {
    return new Promise(resolve => {
        setTimeout(() => {
             // combine mock team with real registered users
            const registeredUsers = getStoredUsers().map((u: any) => ({
                id: u.id,
                name: u.name,
                email: u.email,
                role: u.role,
                avatar: u.avatar,
                status: 'online' as const,
                department: u.department || 'Unassigned',
                joinDate: u.joinDate || 'Today'
            }));
            
            resolve([...DEFAULT_TEAM, ...registeredUsers]);
        }, 400)
    });
};

// Updated signature to take separate ISO dates instead of days
export const createLeaveRequest = async (userId: string, staffName: string, type: LeaveType, duration: LeaveDuration, startIso: string, endIso: string, hours?: string): Promise<OfflineStaff> => {
    return new Promise(async (resolve) => {
        // Send Notification for Request
        await sendNotificationEmail(
            "Request Received",
            `A new ${type} request has been submitted by ${staffName}.`,
            "admin@crewcover.com"
        );

        setTimeout(() => {
            // Simple display format
            const sDate = new Date(startIso);
            const eDate = new Date(endIso);
            const sStr = sDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            const eStr = eDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

            const dateRange = startIso === endIso ? sStr : `${sStr} - ${eStr}`;
            
            const newEntry: OfflineStaff = {
                id: Math.random().toString(36).substr(2, 9),
                userId: userId, 
                name: staffName,
                role: 'Team Member',
                avatar: `https://ui-avatars.com/api/?name=${staffName}&background=random`,
                leaveType: type,
                duration: duration,
                hours: hours,
                dateRange: dateRange,
                startDate: startIso,
                endDate: endIso
            };
            MOCK_OFFLINE_STAFF = [...MOCK_OFFLINE_STAFF, newEntry];
            resolve(newEntry);
        }, 500);
    });
};

// New Dynamic Calculation Logic for 9-5 Coverage
export const calculateShiftDistribution = async (offlineStaff: OfflineStaff[]): Promise<ShiftDistributionData> => {
    const registeredUsers = getStoredUsers();
    const totalStaff = DEFAULT_TEAM.length + registeredUsers.length;

    // Get today's ISO date string
    const today = new Date();
    const todayIso = today.toLocaleDateString('en-CA'); // YYYY-MM-DD

    // Filter staff absent TODAY
    const absentToday = offlineStaff.filter(s => {
        return s.startDate <= todayIso && s.endDate >= todayIso;
    });

    // Start with total capacity
    let morningCount = totalStaff;   // 09:00 - 12:00
    let middayCount = totalStaff;    // 12:00 - 14:00
    let afternoonCount = totalStaff; // 14:00 - 17:00

    absentToday.forEach(staff => {
        if (staff.duration === LeaveDuration.FULL_DAY) {
            morningCount--;
            middayCount--;
            afternoonCount--;
        } else if (staff.duration === LeaveDuration.HALF_DAY_AM) {
            morningCount--;
        } else if (staff.duration === LeaveDuration.HALF_DAY_PM) {
            middayCount--;
            afternoonCount--;
        }
        // Hourly logic omitted for simplicity, assumes partial impact if needed
    });

    // Ensure no negative numbers
    return {
        morning: Math.max(0, morningCount),
        midday: Math.max(0, middayCount),
        afternoon: Math.max(0, afternoonCount),
        totalStaff
    };
};

export const fetchShiftDistribution = async (): Promise<ShiftDistributionData> => {
    // This is now just a wrapper if needed, but we prefer calling calculateShiftDistribution with live data
    return calculateShiftDistribution(MOCK_OFFLINE_STAFF);
};

export const fetchAnnouncements = async (): Promise<Announcement[]> => {
  return new Promise(resolve => setTimeout(() => resolve([...MOCK_ANNOUNCEMENTS]), 300));
};

export const createAnnouncement = async (
    announcement: Omit<Announcement, 'id' | 'date'>, 
    sendEmail: boolean = false
): Promise<Announcement> => {
  
  if (sendEmail) {
      await sendNotificationEmail(
          `New Announcement: ${announcement.title}`,
          `A new ${announcement.type} announcement has been posted by ${announcement.author}:\n\n${announcement.message}`
      );
  }

  return new Promise(resolve => {
    setTimeout(() => {
      const newAnnouncement: Announcement = {
        ...announcement,
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      };
      MOCK_ANNOUNCEMENTS = [newAnnouncement, ...MOCK_ANNOUNCEMENTS];
      resolve(newAnnouncement);
    }, 500);
  });
};

export const fetchEvents = async (): Promise<CompanyEvent[]> => {
  return new Promise(resolve => setTimeout(() => resolve([...MOCK_EVENTS]), 300));
};

export const createEvent = async (
    event: Omit<CompanyEvent, 'id'>, 
    sendEmail: boolean = false
): Promise<CompanyEvent> => {

  if (sendEmail) {
      await sendNotificationEmail(
          `Upcoming Event: ${event.title}`,
          `New event added to the calendar.\nWhen: ${event.date} at ${event.time}\nWhere: ${event.location}`
      );
  }

  return new Promise(async (resolve) => {
    
    // Automatically create a system announcement for the new event
    // This ensures it pushes a notification to the dashboard
    const autoAnnouncement: Omit<Announcement, 'id' | 'date'> = {
        title: `Event Scheduled: ${event.title}`,
        message: `A new event has been added to the calendar.\nWhere: ${event.location}\nWhen: ${event.date} at ${event.time}`,
        author: 'System',
        type: 'info',
        priority: 'Normal',
        targetDept: 'All'
    };
    await createAnnouncement(autoAnnouncement, false);

    setTimeout(() => {
      const newEvent: CompanyEvent = {
        ...event,
        id: Math.random().toString(36).substr(2, 9),
      };
      MOCK_EVENTS = [newEvent, ...MOCK_EVENTS];
      resolve(newEvent);
    }, 500);
  });
};

export const generateReportLog = async (type: 'Availability' | 'Leaves'): Promise<string> => {
    return new Promise(resolve => setTimeout(() => resolve(`Report_${type}_Oct23.pdf`), 1500));
};

export const fetchNotifications = async (): Promise<Notification[]> => {
    const notifs: Notification[] = [];
    MOCK_ANNOUNCEMENTS.forEach(a => {
        notifs.push({
            id: `notif-a-${a.id}`,
            title: a.title, // Use title directly
            message: a.message,
            time: 'Today',
            type: 'announcement',
            read: false
        });
    });
    MOCK_OFFLINE_STAFF.forEach(s => {
        if (s.dateRange.includes('Oct 23')) {
            notifs.push({
                id: `notif-s-${s.id}`,
                title: 'Absence Alert',
                message: `${s.name} is on ${s.leaveType}`,
                time: '9:00 AM',
                type: 'absence',
                read: false
            });
        }
    });
    return notifs;
};

// --- New News & Forum Services ---

export const fetchPragueNews = async (): Promise<NewsItem[]> => {
    return new Promise(resolve => setTimeout(() => resolve([...MOCK_NEWS]), 400));
};

// Simulated fetch that occasionally returns a "new" item
export const checkLatestNews = async (currentCount: number): Promise<NewsItem | null> => {
    return new Promise(resolve => {
        setTimeout(() => {
            // Random chance to simulate a live update if we have static mock data
            // In a real app, this would check a timestamp
            const randomChance = Math.random();
            if (randomChance > 0.7) {
                const newStory: NewsItem = {
                    id: `live-${Date.now()}`,
                    title: 'Live Update: Traffic Disruption on D1',
                    summary: 'Accident reported on Highway D1 near Chodov. Expect delays of up to 45 minutes.',
                    source: 'Traffic Watch',
                    date: 'Just now',
                    url: '#',
                    imageUrl: 'https://images.unsplash.com/photo-1566373702117-6449179d67f9?auto=format&fit=crop&q=80&w=300&h=200'
                };
                // Only return if it's "new" (simulated by random chance here for demo)
                resolve(newStory);
            } else {
                resolve(null);
            }
        }, 800);
    });
};

export const fetchForumPosts = async (): Promise<ForumPost[]> => {
    return new Promise(resolve => {
        setTimeout(() => resolve(getStoredForumPosts()), 400);
    });
};

export const createForumPost = async (user: User, content: string): Promise<ForumPost> => {
    return new Promise(resolve => {
        const posts = getStoredForumPosts();
        const newPost: ForumPost = {
            id: Math.random().toString(36).substr(2, 9),
            authorId: user.id,
            authorName: user.name,
            authorAvatar: user.avatar,
            content: content,
            timestamp: 'Just now',
            likes: [],
            comments: []
        };
        posts.unshift(newPost);
        localStorage.setItem(FORUM_KEY, JSON.stringify(posts));
        resolve(newPost);
    });
};

export const togglePostLike = async (postId: string, userId: string): Promise<void> => {
    return new Promise(resolve => {
        const posts = getStoredForumPosts();
        const post = posts.find(p => p.id === postId);
        if (post) {
            if (post.likes.includes(userId)) {
                post.likes = post.likes.filter(id => id !== userId);
            } else {
                post.likes.push(userId);
            }
            localStorage.setItem(FORUM_KEY, JSON.stringify(posts));
        }
        resolve();
    });
};

export const addPostComment = async (postId: string, user: User, content: string): Promise<void> => {
    return new Promise(resolve => {
        const posts = getStoredForumPosts();
        const post = posts.find(p => p.id === postId);
        if (post) {
            const newComment: ForumComment = {
                id: Math.random().toString(36).substr(2, 9),
                authorId: user.id,
                authorName: user.name,
                authorAvatar: user.avatar,
                content,
                timestamp: 'Just now'
            };
            post.comments.push(newComment);
            localStorage.setItem(FORUM_KEY, JSON.stringify(posts));
        }
        resolve();
    });
};