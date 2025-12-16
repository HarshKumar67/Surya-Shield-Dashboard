import React from 'react';
import { Activity, AlertCircle, CheckCircle, Droplets, RotateCw } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { COLORS } from '../constants';

const MaintenanceMonitor: React.FC = () => {
  // Mock data for circular progress
  const pcmLifeData = [
    { name: 'Used', value: 12 },
    { name: 'Remaining', value: 88 },
  ];
  
  const meltData = [
    { name: 'Liquid', value: 65 },
    { name: 'Solid', value: 35 },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-[#0F4C5C] flex items-center">
            <Activity className="mr-2" size={20} /> System Health Monitor
        </h3>
        <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full flex items-center">
            <CheckCircle size={12} className="mr-1" /> OPERATIONAL
        </span>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* PCM Phase State */}
        <div className="flex flex-col items-center">
            <div className="relative w-32 h-32">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={meltData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={55}
                            startAngle={90}
                            endAngle={-270}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            <Cell fill={COLORS.primary} /> {/* Liquid/Melted */}
                            <Cell fill="#E5E7EB" /> {/* Solid */}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xl font-bold text-gray-800">65%</span>
                    <span className="text-[10px] uppercase text-gray-500">Melted</span>
                </div>
            </div>
            <div className="text-center mt-3">
                <h4 className="font-semibold text-gray-700 text-sm">Phase Change State</h4>
                <p className="text-xs text-gray-500">Heat absorption active</p>
            </div>
        </div>

        {/* Life Cycle */}
        <div className="flex flex-col items-center border-l border-r border-gray-100 px-4">
             <div className="relative w-32 h-32">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pcmLifeData}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={55}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                        >
                            <Cell fill={COLORS.secondary} />
                            <Cell fill="#D1D5DB" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <RotateCw size={24} className="text-gray-400 mb-1" />
                    <span className="text-sm font-bold text-gray-700">Cycle #412</span>
                </div>
            </div>
            <div className="text-center mt-3">
                <h4 className="font-semibold text-gray-700 text-sm">Thermal Cycles</h4>
                <p className="text-xs text-gray-500">Est. Lifespan: 5000 Cycles</p>
            </div>
        </div>

        {/* Glass Health Alerts */}
        <div className="flex flex-col justify-center space-y-4">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-100">
                <div className="p-2 bg-green-100 rounded-full mr-3">
                    <Droplets size={16} className="text-green-600" />
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-800">Seal Integrity</p>
                    <p className="text-xs text-green-600 font-medium">100% - No Leaks Detected</p>
                </div>
            </div>

            <div className="flex items-center p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                <div className="p-2 bg-yellow-100 rounded-full mr-3">
                    <AlertCircle size={16} className="text-yellow-600" />
                </div>
                <div>
                    <p className="text-sm font-semibold text-gray-800">Cleaning Required</p>
                    <p className="text-xs text-yellow-600 font-medium">Dust accumulation: Moderate</p>
                </div>
            </div>
        </div>

      </div>
      
      <div className="bg-[#F8FAFC] p-3 text-center border-t border-gray-100">
         <p className="text-xs text-blue-600 font-semibold flex items-center justify-center">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Predictive AI: PCM performance optimal. Night regeneration anticipated to complete by 04:00 AM.
         </p>
      </div>
    </div>
  );
};

export default MaintenanceMonitor;