import React from 'react';
import { Notification } from '../types';
import { X, Bell, Megaphone, AlertCircle } from 'lucide-react';

interface NotificationModalProps {
  notification: Notification;
  onClose: () => void;
}

export const NotificationModal: React.FC<NotificationModalProps> = ({ notification, onClose }) => {
  const getIcon = () => {
      switch(notification.type) {
          case 'announcement': return <Megaphone className="w-8 h-8 text-blue-500" />;
          case 'absence': return <AlertCircle className="w-8 h-8 text-amber-500" />;
          default: return <Bell className="w-8 h-8 text-slate-500" />;
      }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300" onClick={onClose}>
      <div 
        className="glass-modal w-full max-w-md rounded-2xl overflow-hidden relative transform transition-all scale-100 p-8"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside content
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10 shadow-lg">
                {getIcon()}
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-slate-300 border border-white/10 mb-4">
                {notification.type}
            </span>

            <h3 className="text-2xl font-bold text-white mb-4 leading-tight">{notification.title}</h3>
            
            <div className="bg-slate-900/50 p-6 rounded-xl border border-white/5 w-full mb-6">
                <p className="text-slate-300 text-sm leading-relaxed">
                    {notification.message}
                </p>
            </div>

            <div className="text-xs text-slate-500">
                Received: {notification.time}
            </div>
            
            <button 
                onClick={onClose}
                className="mt-8 px-8 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold shadow-lg shadow-blue-600/20 transition-all"
            >
                Dismiss
            </button>
        </div>
      </div>
    </div>
  );
};