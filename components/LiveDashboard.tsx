import React, { useEffect, useState } from 'react';
import { Thermometer, Sun, Zap, TrendingDown, TrendingUp, Shield, Wind } from 'lucide-react';
import { COLORS } from '../constants';
import { LiveMetric } from '../types';

const MetricCard: React.FC<{ metric: LiveMetric; icon: React.ReactNode }> = ({ metric, icon }) => {
  const isPositiveTrendGood = metric.id !== 'outdoor_temp'; // Context dependent
  const trendColor = metric.trend === 'up' 
    ? (isPositiveTrendGood ? 'text-green-600' : 'text-red-600') 
    : (isPositiveTrendGood ? 'text-red-600' : 'text-green-600');

  const cardBorder = metric.optimal ? 'border-l-4 border-l-[#0F4C5C]' : 'border-l-4 border-l-yellow-500';

  return (
    <div className={`bg-white rounded-lg shadow-sm p-6 border border-gray-200 ${cardBorder} transition-all duration-300 hover:shadow-md`}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-md bg-gray-50">
          {icon}
        </div>
        <div className={`flex items-center text-xs font-semibold px-2 py-1 rounded-full ${metric.trend === 'up' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
           {metric.trend === 'up' ? <TrendingUp size={14} className="mr-1" /> : <TrendingDown size={14} className="mr-1" />}
           {Math.abs(metric.trendValue)}%
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{metric.label}</p>
        <div className="flex items-baseline mt-1 space-x-2">
          <h3 className="text-3xl font-bold text-gray-900">{metric.value}</h3>
          <span className="text-sm font-medium text-gray-500">{metric.unit}</span>
        </div>
      </div>
    </div>
  );
};

const LiveDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<LiveMetric[]>([
    { id: 'indoor_temp', label: 'Indoor Temp', value: 24.2, unit: '°C', trend: 'down', trendValue: 1.2, optimal: true },
    { id: 'outdoor_temp', label: 'Outdoor Temp', value: 38.5, unit: '°C', trend: 'up', trendValue: 2.5, optimal: false },
    { id: 'heat_blocked', label: 'Heat Blocked', value: 87, unit: '%', trend: 'up', trendValue: 4.1, optimal: true },
    { id: 'efficiency', label: 'Energy Efficiency', value: 32, unit: '%', trend: 'up', trendValue: 1.5, optimal: true },
    { id: 'ac_load', label: 'AC Load Reduction', value: 45, unit: '%', trend: 'down', trendValue: 5.2, optimal: true },
  ]);

  // Simulate Live Data Jitter
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(m => {
        const jitter = (Math.random() - 0.5) * 0.2;
        const newValue = Number((m.value + jitter).toFixed(1));
        return { ...m, value: newValue };
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getIcon = (id: string) => {
    switch (id) {
      case 'indoor_temp': return <Thermometer className="text-[#0F4C5C]" size={24} />;
      case 'outdoor_temp': return <Sun className="text-[#F4A300]" size={24} />;
      case 'heat_blocked': return <Shield className="text-[#0F4C5C]" size={24} />;
      case 'efficiency': return <Zap className="text-[#F4A300]" size={24} />;
      case 'ac_load': return <Wind className="text-[#A8E6CF]" size={24} />;
      default: return <Zap size={24} />;
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {metrics.map(metric => (
        <MetricCard key={metric.id} metric={metric} icon={getIcon(metric.id)} />
      ))}
    </div>
  );
};

export default LiveDashboard;