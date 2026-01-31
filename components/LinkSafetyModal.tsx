import React from 'react';
import { ExternalLink, ShieldAlert, X } from 'lucide-react';

interface LinkSafetyModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
}

export const LinkSafetyModal: React.FC<LinkSafetyModalProps> = ({ isOpen, onClose, url }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="glass-modal w-full max-w-md rounded-2xl overflow-hidden relative transform transition-all scale-100">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8 text-center">
            <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/30 shadow-[0_0_30px_rgba(245,158,11,0.2)]">
                <ShieldAlert className="w-8 h-8 text-amber-500" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Leaving Prague Live</h3>
            <p className="text-slate-300 mb-6 text-sm">
                You are about to visit an external website. We cannot verify the security of external links.
            </p>

            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50 mb-8 break-all">
                <p className="text-xs text-blue-400 font-mono">{url}</p>
            </div>

            <div className="flex gap-3">
                <button 
                    onClick={onClose}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-medium transition-all"
                >
                    Go Back
                </button>
                <a 
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                >
                    Proceed <ExternalLink className="w-4 h-4" />
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};