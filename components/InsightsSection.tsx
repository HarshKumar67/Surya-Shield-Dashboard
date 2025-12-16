import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const InsightsSection: React.FC = () => {
  const insights = [
    "SuryaShield is currently operating at 94% thermal efficiency based on local weather data.",
    "Peak cooling load successfully shifted by 4.5 hours today, reducing grid stress.",
    "Projected savings for Q3 2024 will exceed initial estimates by ₹45,000 if current solar trends continue.",
  ];

  return (
    <div className="bg-gradient-to-r from-[#0F4C5C] to-[#135d70] rounded-lg shadow-lg p-6 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full blur-xl"></div>
      
      <div className="flex items-center mb-6">
        <Sparkles className="text-[#A8E6CF] mr-2" size={24} />
        <h3 className="text-xl font-bold tracking-wide">Smart Insights Engine</h3>
      </div>

      <div className="space-y-4 relative z-10">
        {insights.map((text, idx) => (
          <div key={idx} className="flex items-start bg-white/10 p-3 rounded-md backdrop-blur-sm border border-white/5 hover:bg-white/20 transition-colors cursor-default">
            <div className="mt-1 mr-3 min-w-[16px]">
                <div className="w-2 h-2 rounded-full bg-[#F4A300] animate-pulse"></div>
            </div>
            <p className="text-sm font-light leading-relaxed font-mono text-gray-100">
              {text}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-end">
        <button className="text-xs font-semibold text-[#A8E6CF] flex items-center hover:text-white transition-colors">
            VIEW FULL REPORT <ArrowRight size={14} className="ml-1" />
        </button>
      </div>
    </div>
  );
};

export default InsightsSection;