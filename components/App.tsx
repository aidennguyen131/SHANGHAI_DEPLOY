
import React from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Timeline from './components/Timeline';
import DayCard from './components/DayCard';
import InfoSection from './components/InfoSection';
import Utilities from './components/Utilities';
import { itineraryData } from './data';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Header />
      <Navigation />
      
      <main>
        {/* Timeline Overview */}
        <Timeline />

        {/* Detailed Itinerary */}
        <section id="itinerary" className="py-12 bg-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-teal-900 mb-2">Chi Tiết Từng Ngày</h2>
              <p className="text-gray-600">Bấm vào từng ngày để xem chi tiết</p>
            </div>
            
            {itineraryData.map((day) => (
              <DayCard key={day.id} data={day} />
            ))}
          </div>
        </section>

        {/* Info, Checklists, Costs */}
        <InfoSection />
      </main>

      {/* Footer */}
      <footer className="bg-teal-900 text-teal-200 py-8 text-center border-t border-teal-800">
        <p className="mb-2">Thượng Hải 2025 • Group Trip</p>
        <p className="text-sm opacity-60">Enjoy your trip in 2025!</p>
      </footer>

      {/* Floating Utilities */}
      <Utilities />
    </div>
  );
};

export default App;
