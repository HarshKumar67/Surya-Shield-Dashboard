import React, { useState, useMemo } from 'react';
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { COLORS } from '../constants';

interface DetailedThermalData {
  time: string;
  hour: number;
  solarW: number;       // Solar Load in W/m^2
  pcmCharge: number;    // PCM Charge %
  indoorTemp: number;   // Celsius
  outdoorTemp: number;  // Celsius
}

// Simulation for Patna, Bihar (Summer)
// High heat, intense solar load, PCM buffering effect
const generatePatnaSummerData = (): DetailedThermalData[] => {
  const data: DetailedThermalData[] = [];
  
  for (let i = 0; i < 24; i++) {
    // 1. Solar Load (W/m^2): Bell curve peaking at 12:30 PM
    let solarW = 0;
    if (i >= 5 && i <= 19) {
      const peak = 12.5;
      const dist = Math.abs(i - peak);
      solarW = Math.max(0, 950 * Math.exp(-(dist * dist) / 10)); // Peak ~950 W/m^2
    }

    // 2. Outdoor Temp (C): Patna Summer (Low 28°C, High 42°C)
    // Minimum at 5 AM, Maximum at 3 PM (15:00)
    // Sinusoidal approximation shifted
    const tempRange = 14; // 42 - 28
    const minTemp = 28;
    // Shift sine wave so min is at 5 AM (i=5 -> -1)
    // (i - 14) implies max at 14+x. We want max at 15. 
    // cos((i - 15) / 24 * 2PI) roughly
    const outdoorTemp = minTemp + (tempRange / 2) * (1 - Math.cos(((i - 5) / 24) * 2 * Math.PI));

    // 3. PCM Charge (%): Accumulates heat. 
    // Starts charging when temp > 30 and solar > 0. 
    // Discharges when temp drops.
    // Modeled as a lagged accumulation of solar + temp delta
    let pcmCharge = 0;
    if (i < 6) pcmCharge = 10 - (i * 1.5); // Discharging slowly at night
    else if (i < 10) pcmCharge = 10 + (i - 6) * 5; // Morning charge
    else if (i < 16) pcmCharge = 30 + (i - 10) * 11; // Peak charge time
    else if (i < 20) pcmCharge = 96 - (i - 16) * 5; // Starting to cool
    else pcmCharge = 76 - (i - 20) * 8; // Evening discharge

    // Clamp PCM
    pcmCharge = Math.min(100, Math.max(0, pcmCharge));

    // 4. Indoor Temp (C): Damped and Lagged
    // SuryaShield effect: Max temp capped significantly lower, peak shifted
    // Base 26, moves slightly with outdoor but heavily suppressed
    const indoorTemp = 26 + (outdoorTemp - 26) * 0.25 + (pcmCharge > 50 ? 0.5 : 0);

    data.push({
      time: `${i.toString().padStart(2, '0')}:00`,
      hour: i,
      solarW: Math.round(solarW),
      pcmCharge: Math.round(pcmCharge),
      indoorTemp: Number(indoorTemp.toFixed(1)),
      outdoorTemp: Number(outdoorTemp.toFixed(1))
    });
  }
  return data;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-gray-100 shadow-xl rounded-lg">
        <p className="font-bold text-gray-800 mb-2 border-b border-gray-100 pb-2">{label}</p>
        <div className="space-y-2">
          {/* Heat Reflected */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-[#F4A300] mr-2"></div>
              <span className="text-xs text-gray-500 font-medium">Heat Reflected</span>
            </div>
            <span className="text-sm font-bold text-gray-700">{payload.find((p: any) => p.dataKey === 'solarW')?.value} W/m²</span>
          </div>
           {/* PCM Charge */}
           <div className="flex items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-[#A8E6CF] mr-2"></div>
              <span className="text-xs text-gray-500 font-medium">PCM Charge</span>
            </div>
            <span className="text-sm font-bold text-gray-700">{payload.find((p: any) => p.dataKey === 'pcmCharge')?.value} %</span>
          </div>
          {/* Outdoor Temp */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
              <span className="text-xs text-gray-500 font-medium">Outdoor Temp</span>
            </div>
            <span className="text-sm font-bold text-gray-700">{payload.find((p: any) => p.dataKey === 'outdoorTemp')?.value} °C</span>
          </div>
          {/* Indoor Temp */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-[#0F4C5C] mr-2"></div>
              <span className="text-xs text-gray-500 font-medium">Indoor Temp</span>
            </div>
            <span className="text-sm font-bold text-gray-700">{payload.find((p: any) => p.dataKey === 'indoorTemp')?.value} °C</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const ThermalGraph: React.FC = () => {
  const [data] = useState<DetailedThermalData[]>(generatePatnaSummerData());
  const [timeMode, setTimeMode] = useState<'Today' | 'Historical'>('Today');

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Thermal Intelligence Timeline</h3>
          <p className="text-sm text-gray-500 mt-1">Solar heat reflection, PCM storage, and night-time release cycle.</p>
        </div>
        
        <div className="mt-4 md:mt-0 bg-gray-100 p-1 rounded-lg flex text-sm font-medium">
          <button 
            onClick={() => setTimeMode('Today')}
            className={`px-4 py-1.5 rounded-md transition-all ${timeMode === 'Today' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Today
          </button>
          <button 
             onClick={() => setTimeMode('Historical')}
             className={`px-4 py-1.5 rounded-md transition-all ${timeMode === 'Historical' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            Historical
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
            <defs>
              <linearGradient id="colorReflected" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0.05}/>
              </linearGradient>
              <linearGradient id="colorPCM" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.accent} stopOpacity={0.4}/>
                <stop offset="95%" stopColor={COLORS.accent} stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            
            <XAxis 
                dataKey="time" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                dy={10}
            />
            
            {/* Left Axis: Temperature */}
            <YAxis 
                yAxisId="temp" 
                orientation="left" 
                domain={[0, 45]} 
                ticks={[0, 9, 18, 27, 36]} 
                axisLine={false} 
                tickLine={false}
                tickFormatter={(val) => `${val}°C`}
                tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            
            {/* Right Axis: Solar Load (W/m2) */}
            <YAxis 
                yAxisId="solar" 
                orientation="right" 
                domain={[0, 1000]}
                ticks={[0, 200, 400, 600, 800]} 
                axisLine={false} 
                tickLine={false}
                tickFormatter={(val) => `${val}W`}
                tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            
            {/* Hidden Axis for Percentage to scale PCM nicely without showing ticks */}
            <YAxis 
                yAxisId="percent" 
                orientation="right" 
                domain={[0, 100]} 
                hide 
            />

            <Tooltip content={<CustomTooltip />} />
            
            <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ paddingTop: '20px' }}
            />

            {/* Areas */}
            <Area 
                yAxisId="solar"
                type="monotone" 
                dataKey="solarW" 
                name="Heat Reflected" 
                stroke={COLORS.primary} 
                fill="url(#colorReflected)" 
                strokeWidth={2}
            />
             <Area 
                yAxisId="percent"
                type="monotone" 
                dataKey="pcmCharge" 
                name="PCM Charge (Heat Stored)" 
                stroke={COLORS.accent} 
                fill="url(#colorPCM)" 
                strokeWidth={2}
            />

            {/* Lines */}
            <Line 
                yAxisId="temp"
                type="monotone" 
                dataKey="outdoorTemp" 
                name="Outdoor Temp" 
                stroke="#EF4444" 
                strokeWidth={2} 
                strokeDasharray="5 5"
                dot={false}
            />
            <Line 
                yAxisId="temp"
                type="monotone" 
                dataKey="indoorTemp" 
                name="Indoor Temp (SuryaShield)" 
                stroke={COLORS.secondary} 
                strokeWidth={3} 
                dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ThermalGraph;