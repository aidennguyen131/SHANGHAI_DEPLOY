import React from 'react';
import { Plane, Castle, Building, ShoppingBag, Camera, Home } from 'lucide-react';
import { itineraryData } from '../data';

const Timeline: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'plane': return <Plane size={20} />;
      case 'castle': return <Castle size={20} />;
      case 'building': return <Building size={20} />;
      case 'shopping-bag': return <ShoppingBag size={20} />;
      case 'camera': return <Camera size={20} />;
      default: return <Home size={20} />;
    }
  };

  return (
    <section id="timeline" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-teal-900 mb-4">Tổng Quan Lịch Trình</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>

        {/* Desktop Timeline */}
        <div className="hidden md:flex justify-between items-center relative px-10">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-10 right-10 h-1 bg-gray-200 -z-0 transform -translate-y-1/2 rounded-full"></div>

          {itineraryData.map((day, index) => (
            <div key={day.id} className="relative z-10 flex flex-col items-center group cursor-pointer" 
                 onClick={() => document.getElementById(day.id)?.scrollIntoView({ behavior: 'smooth' })}>
              <div className="w-14 h-14 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-lg group-hover:bg-amber-500 group-hover:scale-110 transition-all duration-300 border-4 border-white">
                {getIcon(day.icon)}
              </div>
              <div className="mt-6 text-center">
                <div className="font-bold text-teal-900 text-lg">{day.date}</div>
                <div className="text-xs text-gray-500 font-medium uppercase tracking-wider bg-white px-2 py-1 rounded shadow-sm border border-gray-100 mt-1 max-w-[120px] mx-auto truncate">
                  {day.highlight}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-8 pl-4 border-l-2 border-gray-200 ml-4 relative">
          {itineraryData.map((day) => (
            <div key={day.id} className="relative pl-8 group" onClick={() => document.getElementById(day.id)?.scrollIntoView({ behavior: 'smooth' })}>
              <div className="absolute -left-[21px] top-0 w-10 h-10 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-md border-4 border-white group-active:bg-amber-500 transition-colors">
                 {getIcon(day.icon)}
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 active:ring-2 active:ring-amber-200 transition-all">
                <span className="text-xs font-bold text-amber-600 uppercase mb-1 block">{day.date}</span>
                <h3 className="font-bold text-gray-900 text-lg">{day.highlight}</h3>
                <p className="text-xs text-gray-500 mt-1">{day.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;