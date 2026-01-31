import React from 'react';
import { AlertTriangle, Lock, Server, BookOpen, CheckCircle, ArrowLeft, ExternalLink } from 'lucide-react';

interface SupportPageProps {
  onBack: () => void;
}

export const SupportPage: React.FC<SupportPageProps> = ({ onBack }) => {
  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBack}
          className="p-2 rounded-full bg-white dark:bg-slate-800 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Self Support Center</h2>
          <p className="text-slate-500 dark:text-slate-400">Troubleshooting guides and SAP Engineering protocols.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Common Errors Section */}
        <section className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-rose-100 dark:bg-rose-900/30 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-rose-600 dark:text-rose-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Common Login Errors</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Lock className="w-4 h-4" /> Invalid Credentials
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                 This occurs when the password entered does not match our records.
                 <br/>• Ensure Caps Lock is OFF.
                 <br/>• Use the "Forgot Password" link to reset if needed.
              </p>
            </div>
            
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> User Not Found
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                 The email address entered is not registered in the system.
                 <br/>• Ensure you have completed the Registration process.
                 <br/>• Check for typos in the email address.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-700">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <Server className="w-4 h-4" /> Service Unavailable
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                If the dashboard is not loading live data, check your VPN connection to the corporate network. 
                Refresh the page (F5) to re-establish the socket connection.
              </p>
            </div>
          </div>
        </section>

        {/* SAP Guidelines Section */}
        <section className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">SAP Tech Guidelines</h3>
          </div>

          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
              <div>
                <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Official Support Channel</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  For technical issues related to SAP backend integration, please refer to the official documentation.
                </p>
                <a href="#" className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:text-blue-400 hover:underline">
                    SAP Tech Support Guidelines <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
              <div>
                <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Incident Logging</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  All critical outages must be logged in SAP Solution Manager within 15 minutes of detection. 
                  Reference the CrewCover ID (CC-ID) in the ticket.
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
              <div>
                <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Data Synchronization</h5>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  The dashboard syncs with the HR master data via API v2. If user roles are incorrect, 
                  verify the SAP HCM OM (Organizational Management) structure.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};