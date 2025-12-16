import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
                <h4 className="text-white text-lg font-bold mb-4">SuryaShield</h4>
                <p className="text-sm leading-relaxed">
                    Advanced PCM-Layered Eco-Glass technology for the next generation of smart, sustainable infrastructure. 
                    Designed in India for tropical climates.
                </p>
            </div>
            <div>
                <h4 className="text-white text-lg font-bold mb-4">Connect</h4>
                <ul className="space-y-2 text-sm">
                    <li><a href="#" className="hover:text-[#F4A300]">Government Relations</a></li>
                    <li><a href="#" className="hover:text-[#F4A300]">Investor Portal</a></li>
                    <li><a href="#" className="hover:text-[#F4A300]">Technical Specifications</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white text-lg font-bold mb-4">Certifications</h4>
                <div className="flex space-x-4">
                    <div className="h-10 w-16 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-gray-300">ISO 9001</div>
                    <div className="h-10 w-16 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-gray-300">GRIHA</div>
                    <div className="h-10 w-16 bg-gray-700 rounded flex items-center justify-center text-xs font-bold text-gray-300">IGBC</div>
                </div>
            </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>© 2024 SuryaShield Climate-Tech Innovation. All rights reserved.</p>
            <p className="mt-2 md:mt-0 italic opacity-60">Disclaimer: All data shown is simulated for demonstration purposes.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;