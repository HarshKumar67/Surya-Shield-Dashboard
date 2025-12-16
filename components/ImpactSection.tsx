import React from 'react';
import { Leaf, CloudOff, Grid } from 'lucide-react';

const ImpactCard: React.FC<{ icon: React.ReactNode; value: string; label: string; sub: string }> = ({ icon, value, label, sub }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center hover:border-green-200 transition-colors">
    <div className="p-3 bg-green-50 rounded-full mb-4">
        {icon}
    </div>
    <h4 className="text-3xl font-bold text-gray-800 mb-1">{value}</h4>
    <p className="text-sm font-bold text-[#0F4C5C] uppercase tracking-wide mb-2">{label}</p>
    <p className="text-xs text-gray-400">{sub}</p>
  </div>
);

const ImpactSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ImpactCard 
            icon={<CloudOff size={32} className="text-green-600" />}
            value="12.4 Tons"
            label="CO₂ Emissions Avoided"
            sub="Since Installation (Jan 2023)"
        />
        <ImpactCard 
            icon={<Leaf size={32} className="text-green-600" />}
            value="450"
            label="Equivalent Trees Saved"
            sub="Based on EPA Calculator"
        />
        <ImpactCard 
            icon={<Grid size={32} className="text-green-600" />}
            value="18%"
            label="Peak Grid Load Reduced"
            sub="During 1PM - 4PM interval"
        />
    </div>
  );
};

export default ImpactSection;