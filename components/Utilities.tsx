
import React, { useState } from 'react';
import { Calculator, ArrowUp } from 'lucide-react';

const Utilities: React.FC = () => {
  const [showConverter, setShowConverter] = useState(false);
  const [cny, setCny] = useState<number | ''>('');
  const rate = 3950; // Tỷ giá cập nhật

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 flex flex-col items-end gap-3 z-40">
      
      {/* Currency Converter Widget */}
      {showConverter && (
        <div className="bg-white p-4 rounded-xl shadow-2xl border border-gray-200 w-64 mb-2 animate-fade-in-up">
          <h5 className="font-bold text-teal-800 mb-2 text-sm">Chuyển đổi tiền tệ</h5>
          <div className="flex flex-col gap-2">
            <div className="relative">
              <span className="absolute left-3 top-2 text-gray-500 text-sm">¥</span>
              <input 
                type="number" 
                value={cny}
                onChange={(e) => setCny(Number(e.target.value))}
                placeholder="CNY"
                className="w-full bg-gray-50 border border-gray-300 rounded-md py-1.5 pl-8 pr-3 text-sm focus:outline-none focus:border-teal-500"
              />
            </div>
            <div className="text-center text-gray-400">⬇</div>
            <div className="bg-teal-50 p-2 rounded text-right font-mono font-bold text-teal-800">
              {cny ? (cny * rate).toLocaleString('vi-VN') : '0'} ₫
            </div>
            <p className="text-[10px] text-gray-400 text-center">Rate: 1 CNY ≈ {rate} VND</p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        {/* Toggle Converter Button */}
        <button 
          onClick={() => setShowConverter(!showConverter)}
          className="bg-teal-600 hover:bg-teal-700 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
          title="Currency Converter"
        >
          <Calculator size={24} />
        </button>

        {/* Scroll Top Button */}
        <button 
          onClick={scrollToTop}
          className="bg-amber-500 hover:bg-amber-600 text-white p-3 rounded-full shadow-lg transition-transform hover:scale-110"
          title="Scroll to Top"
        >
          <ArrowUp size={24} />
        </button>
      </div>

    </div>
  );
};

export default Utilities;
