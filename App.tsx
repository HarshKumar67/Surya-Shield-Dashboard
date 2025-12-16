import React from 'react';
import Header from './components/Header';
import LiveDashboard from './components/LiveDashboard';
import ThermalGraph from './components/ThermalGraph';
import AnalyticsSection from './components/AnalyticsSection';
import MaintenanceMonitor from './components/MaintenanceMonitor';
import InsightsSection from './components/InsightsSection';
import ImpactSection from './components/ImpactSection';
import Footer from './components/Footer';
import { SECTION_IDS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-gray-900 font-sans selection:bg-[#F4A300] selection:text-white">
      <Header />
      
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        
        {/* Section 1: Hero / Header Text (Implicit in UI design) */}
        <div className="text-center md:text-left mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-[#0F4C5C] tracking-tight">
                Building Energy Performance
            </h1>
            <p className="mt-2 text-lg text-gray-600">
                Real-time telemetry for Block A (Govt. Complex)
            </p>
        </div>

        {/* Section 2: Live Performance Dashboard */}
        <section id={SECTION_IDS.dashboard} className="scroll-mt-24">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800 border-l-4 border-[#F4A300] pl-3">
                    Live Status
                </h2>
                <div className="flex items-center space-x-2">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-gray-500 uppercase">System Online</span>
                </div>
            </div>
            <LiveDashboard />
        </section>

        {/* Section 3: Thermal Intelligence */}
        <section id={SECTION_IDS.performance} className="scroll-mt-24">
             <h2 className="text-xl font-bold text-gray-800 border-l-4 border-[#0F4C5C] pl-3 mb-4">
                Thermal Intelligence
            </h2>
            <ThermalGraph />
        </section>

        {/* Section 4: Analytics */}
        <section id={SECTION_IDS.analytics} className="scroll-mt-24">
             <h2 className="text-xl font-bold text-gray-800 border-l-4 border-[#0F4C5C] pl-3 mb-4">
                Savings Analytics
            </h2>
            <AnalyticsSection />
        </section>

        {/* Split Section: Maintenance & Insights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <section id={SECTION_IDS.maintenance} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-gray-800 border-l-4 border-[#F4A300] pl-3 mb-4">
                    PCM Maintenance
                </h2>
                <MaintenanceMonitor />
            </section>

            <section className="scroll-mt-24">
                <h2 className="text-xl font-bold text-gray-800 border-l-4 border-[#A8E6CF] pl-3 mb-4">
                    Smart Insights
                </h2>
                <InsightsSection />
            </section>
        </div>

        {/* Section 7: Impact */}
        <section id={SECTION_IDS.impact} className="scroll-mt-24">
            <h2 className="text-xl font-bold text-gray-800 border-l-4 border-green-600 pl-3 mb-4">
                Environmental Impact
            </h2>
            <ImpactSection />
        </section>

        {/* Section 8: About */}
        <section id={SECTION_IDS.about} className="scroll-mt-24 bg-white p-8 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-[#0F4C5C] mb-4">About SuryaShield Technology</h2>
            <div className="prose max-w-none text-gray-600">
                <p className="mb-4">
                    SuryaShield integrates advanced <strong>Phase Change Materials (PCM)</strong> directly into architectural glass panels. This passive technology regulates indoor temperature by absorbing excess solar heat during peak daylight hours (melting the PCM) and releasing it slowly as the ambient temperature drops (solidifying the PCM).
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 bg-gray-50 rounded border border-gray-100">
                        <h4 className="font-bold text-gray-800 mb-2">Zero Electricity</h4>
                        <p className="text-sm">Functions entirely on thermodynamic principles without external power.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded border border-gray-100">
                        <h4 className="font-bold text-gray-800 mb-2">Retrofit Ready</h4>
                        <p className="text-sm">Designed to fit existing window frames standard in Indian construction.</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded border border-gray-100">
                        <h4 className="font-bold text-gray-800 mb-2">Tropical Design</h4>
                        <p className="text-sm">Calibrated specifically for high-UV, high-temperature zones.</p>
                    </div>
                </div>
            </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default App;