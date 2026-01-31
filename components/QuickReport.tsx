import React, { useState } from 'react';
import { generateReportLog } from '../services/api';
import { Loader2, Download } from 'lucide-react';

export const QuickReport: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
        const fileName = await generateReportLog('Leaves');
        alert(`Report generated and logged: ${fileName}\n(Download simulation complete)`);
    } finally {
        setIsGenerating(false);
    }
  };

  return (
    <div className="bg-blue-600 rounded-xl p-6 flex flex-col justify-between h-full shadow-lg shadow-blue-900/20 hover:shadow-2xl hover:shadow-blue-900/40 hover:-translate-y-0.5 transition-all duration-300">
      <div>
        <h3 className="text-lg font-bold text-white mb-2">PDF Reports</h3>
        <p className="text-blue-100 text-sm mb-6">
          Generate and download the monthly leave report.
        </p>
      </div>
      
      <div className="space-y-3 mt-auto">
          <button 
            onClick={handleDownload}
            disabled={isGenerating}
            className="w-full bg-white text-blue-600 font-bold py-3 px-4 rounded-lg hover:bg-blue-50 transition-colors text-sm flex items-center justify-between shadow-sm hover:shadow-md"
          >
             <span>Download Leave Report</span>
             {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          </button>
      </div>
    </div>
  );
};