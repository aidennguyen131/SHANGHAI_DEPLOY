import React from 'react';
import { ChevronDown } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1548919973-5cef591cdbc9?q=80&w=2070&auto=format&fit=crop" 
          alt="Shanghai Skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-teal-900/60 via-teal-900/40 to-teal-950"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="inline-block px-4 py-1 mb-6 border border-amber-400 text-amber-400 rounded-full text-sm font-semibold tracking-wide uppercase bg-black/20 backdrop-blur-sm">
          Group Trip • 15 Pax • 7.5 Couples
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-lg leading-tight">
          Chuyến Du Lịch <br className="md:hidden"/> Thượng Hải <span className="text-amber-400">2025</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-100 mb-4 font-light drop-shadow-md">
          Hành trình 6 ngày 5 đêm đón Giáng Sinh & Năm Mới
        </p>
        <p className="text-lg text-teal-200 mb-12 font-mono font-medium">
          25/12 — 30/12/2025
        </p>
        
        <button 
          onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-amber-500 hover:bg-amber-600 text-teal-950 font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 shadow-xl flex items-center gap-2 mx-auto"
        >
          Xem Lịch Trình
          <ChevronDown size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;