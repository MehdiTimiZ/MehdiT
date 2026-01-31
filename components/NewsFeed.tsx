import React, { useState, useEffect } from 'react';
import { NewsItem, CompanyEvent } from '../types';
import { Calendar, MapPin, RefreshCw } from 'lucide-react';
import { LinkSafetyModal } from './LinkSafetyModal';
import { checkLatestNews } from '../services/api';

interface NewsFeedProps {
  news: NewsItem[];
  events: CompanyEvent[];
}

export const NewsFeed: React.FC<NewsFeedProps> = ({ news: initialNews, events }) => {
  const [localNews, setLocalNews] = useState<NewsItem[]>(initialNews);
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Filter events to show only today or future events
  const futureEvents = events.filter(e => {
      const eventDate = new Date(e.date);
      const today = new Date();
      today.setHours(0,0,0,0); // compare date part only
      return eventDate >= today;
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).slice(0, 3); // Take top 3 closest

  // Simulate Live Updates
  useEffect(() => {
    // Poll every 30 seconds for "Breaking News"
    const interval = setInterval(async () => {
        setIsUpdating(true);
        const newStory = await checkLatestNews(localNews.length);
        if (newStory) {
            setLocalNews(prev => [newStory, ...prev]);
        }
        setIsUpdating(false);
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [localNews.length]);

  // Sync props
  useEffect(() => {
      setLocalNews(initialNews);
  }, [initialNews]);

  const handleLinkClick = (e: React.MouseEvent, url: string) => {
    e.preventDefault();
    setSelectedUrl(url);
    setSafetyModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <LinkSafetyModal 
        isOpen={safetyModalOpen} 
        onClose={() => setSafetyModalOpen(false)} 
        url={selectedUrl} 
      />

      {/* Local News Section */}
      <div className="glass-panel rounded-xl p-6 transition-all hover:-translate-y-0.5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white shadow-black drop-shadow-md">Prague Live Feed</h3>
            <div className="flex items-center gap-2">
                {isUpdating && <RefreshCw className="w-3 h-3 text-slate-400 animate-spin" />}
                <span className="text-xs text-white/90 bg-red-500 px-2 py-0.5 rounded shadow-lg shadow-red-500/20 animate-pulse font-bold">LIVE</span>
            </div>
          </div>
          
          <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
              {localNews.map((item, index) => (
                  <div key={item.id} className={`group border-b border-slate-200 dark:border-white/5 last:border-0 pb-4 last:pb-0 ${index === 0 ? 'animate-in slide-in-from-top-4 duration-500' : ''}`}>
                      <a 
                        href={item.url} 
                        onClick={(e) => handleLinkClick(e, item.url)}
                        className="block hover:bg-slate-50 dark:hover:bg-white/5 -mx-2 p-2 rounded-lg transition-colors"
                      >
                        <div className="flex gap-3">
                            {item.imageUrl && (
                                <img src={item.imageUrl} alt="Thumb" className="w-16 h-16 object-cover rounded-lg hidden sm:block shadow-md border border-slate-200 dark:border-white/10" />
                            )}
                            <div>
                                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                                    {item.title}
                                </h4>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{item.summary}</p>
                                <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400 dark:text-slate-500">
                                    <span className="font-semibold text-blue-500 dark:text-blue-400">{item.source}</span>
                                    <span>•</span>
                                    <span>{item.date}</span>
                                </div>
                            </div>
                        </div>
                      </a>
                  </div>
              ))}
          </div>
      </div>

      {/* Local Events Section */}
      <div className="glass-panel rounded-xl p-6 transition-all hover:-translate-y-0.5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white shadow-black drop-shadow-md">Upcoming Events</h3>
            <Calendar className="w-4 h-4 text-slate-400" />
          </div>

          <div className="space-y-3">
              {futureEvents.length > 0 ? futureEvents.map(event => (
                  <div key={event.id} className="flex gap-3 p-3 bg-white dark:bg-slate-900/40 rounded-lg border border-slate-200 dark:border-white/5 hover:border-blue-500/50 transition-colors shadow-sm">
                      <div className="flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800/80 rounded p-2 min-w-[50px] border border-slate-200 dark:border-white/10 shadow-inner">
                          <span className="text-[10px] font-bold text-red-500 dark:text-red-400 uppercase">{event.date.split(' ')[0]}</span>
                          <span className="text-lg font-bold text-slate-900 dark:text-white">{event.date.split(' ')[1].replace(',','')}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate" title={event.title}>{event.title}</h4>
                          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mt-1">
                              <MapPin className="w-3 h-3" />
                              <span className="truncate">{event.location}</span>
                          </div>
                          <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{event.time}</div>
                      </div>
                  </div>
              )) : (
                  <div className="text-center py-4 text-sm text-slate-500">No upcoming events scheduled.</div>
              )}
          </div>
      </div>
    </div>
  );
};