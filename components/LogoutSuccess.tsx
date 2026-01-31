import React, { useEffect } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

interface LogoutSuccessProps {
  onReturnToLogin: () => void;
}

export const LogoutSuccess: React.FC<LogoutSuccessProps> = ({ onReturnToLogin }) => {
  
  // Auto-redirect after 3 seconds if user doesn't click
  useEffect(() => {
    const timer = setTimeout(() => {
        onReturnToLogin();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onReturnToLogin]);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 animate-in fade-in zoom-in duration-300">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-2xl text-center">
        
        <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </div>

        <h1 className="text-2xl font-bold text-white mb-2">Signed Out Successfully</h1>
        <p className="text-slate-400 mb-8">
            Thank you for using CrewCover. Your session has been safely terminated.
        </p>

        <button 
            onClick={onReturnToLogin}
            className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-4 rounded-xl transition-all"
        >
            Return to Login
        </button>

        <div className="mt-6 flex items-center justify-center gap-2 text-slate-500 text-xs">
            <ShieldCheck className="w-3 h-3" />
            <span>Secure Connection</span>
        </div>
      </div>
    </div>
  );
};