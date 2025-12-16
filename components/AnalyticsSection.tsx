import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line } from 'recharts';
import { COLORS } from '../constants';
import { IndianRupee, TrendingUp, Zap } from 'lucide-react';

const weeklyData = [
  { day: 'Mon', amount: 450 },
  { day: 'Tue', amount: 520 },
  { day: 'Wed', amount: 480 },
  { day: 'Thu', amount: 610 },
  { day: 'Fri', amount: 590 },
  { day: 'Sat', amount: 320 },
  { day: 'Sun', amount: 350 },
];

const monthlyTrend = [
  { month: 'Jan', kwh: 120 },
  { month: 'Feb', kwh: 135 },
  { month: 'Mar', kwh: 180 },
  { month: 'Apr', kwh: 250 },
  { month: 'May', kwh: 310 },
  { month: 'Jun', kwh: 290 },
];

const AnalyticsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Counters Panel */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-full flex flex-col justify-center">
            <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
                <IndianRupee size={20} className="mr-2 text-[#F4A300]" /> Cost Efficiency
            </h3>
            
            <div className="space-y-6">
                <div>
                    <p className="text-sm text-gray-500">Projected Monthly Savings</p>
                    <div className="flex items-baseline">
                        <span className="text-4xl font-extrabold text-[#0F4C5C]">₹ 12,450</span>
                        <span className="ml-2 text-sm font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">+18% vs last month</span>
                    </div>
                </div>

                <div>
                    <p className="text-sm text-gray-500">Daily Energy Saved</p>
                    <div className="flex items-baseline">
                        <span className="text-3xl font-bold text-gray-800">42.5</span>
                        <span className="ml-1 text-sm font-medium text-gray-500">kWh</span>
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 mb-2">Annual CO₂ Reduction</p>
                    <div className="w-full bg-gray-100 rounded-full h-2.5 mb-1">
                        <div className="bg-[#A8E6CF] h-2.5 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                        <span>Current: 850kg</span>
                        <span>Target: 1.2T</span>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Weekly Savings Chart */}
      <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Weekly Cost Savings</h3>
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={12} />
                    <Tooltip 
                        formatter={(value: number) => [`₹${value}`, 'Savings']}
                        cursor={{fill: 'transparent'}}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                        {weeklyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 4 ? COLORS.primary : '#E5E7EB'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">Peak savings achieved on Friday due to high solar load.</p>
      </div>

      {/* Monthly kWh Trend */}
      <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Energy Offset (kWh)</h3>
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }}/>
                    <Line 
                        type="monotone" 
                        dataKey="kwh" 
                        stroke={COLORS.secondary} 
                        strokeWidth={3} 
                        dot={{r: 4, fill: COLORS.secondary, strokeWidth: 2, stroke: '#fff'}}
                        activeDot={{r: 6}}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">Consistently increasing offset as summer approaches.</p>
      </div>

    </div>
  );
};
import { CartesianGrid } from 'recharts';

export default AnalyticsSection;