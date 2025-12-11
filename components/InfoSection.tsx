
import React from 'react';
import { preTripChecklist, emergencyContacts, costs, travelTips, commonPhrases, bookingGuide } from '../data';
import Checklist from './Checklist';
import { Phone, ShieldAlert, PiggyBank, Smile, Smartphone, Utensils, AlertTriangle, Lightbulb, Languages, CalendarCheck } from 'lucide-react';

const InfoSection: React.FC = () => {
  const getTipIcon = (icon: string) => {
    switch(icon) {
      case 'piggy-bank': return <PiggyBank className="w-6 h-6"/>;
      case 'shield': return <ShieldAlert className="w-6 h-6"/>;
      case 'smile': return <Smile className="w-6 h-6"/>;
      case 'smartphone': return <Smartphone className="w-6 h-6"/>;
      case 'utensils': return <Utensils className="w-6 h-6"/>;
      case 'alert-triangle': return <AlertTriangle className="w-6 h-6"/>;
      default: return <Lightbulb className="w-6 h-6"/>;
    }
  };

  return (
    <div className="space-y-16 py-10 bg-white">
      
      {/* Preparation Checklist */}
      <section id="checklist" className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-teal-900 mb-2">Checklist Chuẩn Bị</h2>
          <p className="text-gray-600">Đừng quên những thứ quan trọng này nhé</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Checklist id="prep-weeks" title="2-3 Tuần Trước" items={preTripChecklist.weeksBefore} className="h-full border-t-4 border-t-teal-500" />
          <Checklist id="prep-1week" title="1 Tuần Trước" items={preTripChecklist.oneWeekBefore} className="h-full border-t-4 border-t-amber-500" />
          <Checklist id="prep-packing" title="Packing List" items={preTripChecklist.packing} className="h-full border-t-4 border-t-red-500" />
        </div>
      </section>

      {/* Language & Booking Guide */}
      <section className="bg-amber-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Chinese Phrases */}
            <div>
               <div className="flex items-center gap-3 mb-6">
                 <Languages className="w-8 h-8 text-teal-800" />
                 <h2 className="text-2xl font-bold text-teal-900">Giao Tiếp Cơ Bản</h2>
               </div>
               <div className="bg-white rounded-xl shadow-sm border border-amber-200 overflow-hidden">
                 <div className="grid grid-cols-3 bg-amber-100 p-3 font-bold text-amber-900 text-sm">
                   <div>Tiếng Việt</div>
                   <div>Pinyin (Đọc)</div>
                   <div>Tiếng Trung</div>
                 </div>
                 <div className="divide-y divide-amber-50">
                   {commonPhrases.map((phrase, idx) => (
                     <div key={idx} className="grid grid-cols-3 p-3 hover:bg-amber-50 text-sm">
                       <div className="font-medium text-gray-700">{phrase.vi}</div>
                       <div className="text-gray-500 italic">{phrase.pinyin}</div>
                       <div className="font-bold text-teal-700 text-lg">{phrase.cn}</div>
                     </div>
                   ))}
                 </div>
               </div>
            </div>

            {/* Booking Guide */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                 <CalendarCheck className="w-8 h-8 text-teal-800" />
                 <h2 className="text-2xl font-bold text-teal-900">Hướng Dẫn Đặt Bàn</h2>
               </div>
               <div className="space-y-4">
                 {bookingGuide.map((guide, idx) => (
                   <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                     <h3 className="font-bold text-lg text-teal-800 mb-3">{guide.title}</h3>
                     <ul className="space-y-2">
                       {guide.content.map((item, i) => (
                         <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                           <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0"></span>
                           {item}
                         </li>
                       ))}
                     </ul>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Costs */}
      <section id="costs" className="bg-teal-50 py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-teal-900">Dự Toán Chi Phí 2025</h2>
            <p className="text-gray-600 italic mt-2">(Đơn vị: CNY / Người)</p>
          </div>
          <div className="overflow-x-auto bg-white rounded-xl shadow-lg border border-gray-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-teal-800 text-white">
                  <th className="p-4 font-semibold whitespace-nowrap">Hạng mục</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Budget (Tiết kiệm)</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Mid-Range (Thoải mái)</th>
                  <th className="p-4 font-semibold whitespace-nowrap">Luxury (Sang chảnh)</th>
                </tr>
              </thead>
              <tbody>
                {costs.map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-4 font-medium text-gray-800">{row.category}</td>
                    <td className="p-4 text-gray-600">{row.budget}</td>
                    <td className="p-4 text-teal-700 font-bold">{row.mid}</td>
                    <td className="p-4 text-amber-600">{row.luxury}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-center text-gray-500 mt-4">* Chưa bao gồm vé máy bay. Tỷ giá cập nhật: 1 CNY ≈ 3,950 VND</p>
        </div>
      </section>

      {/* Travel Tips */}
      <section id="tips" className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-teal-900 mb-2">Tips Du Lịch Mới Nhất</h2>
          <div className="w-24 h-1 bg-amber-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {travelTips.map((tip, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className={`flex items-center gap-3 mb-4 ${tip.color}`}>
                {getTipIcon(tip.icon)}
                <h3 className="text-xl font-bold">{tip.title}</h3>
              </div>
              <ul className="space-y-3">
                {tip.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Emergency Contacts */}
      <section id="info" className="bg-red-50 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-red-900 flex items-center justify-center gap-3">
              <Phone className="w-8 h-8"/> Thông Tin Khẩn Cấp
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {emergencyContacts.map((contact, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl shadow-sm border border-red-100 flex items-center justify-between hover:shadow-md transition-shadow">
                <div>
                  <p className="font-bold text-gray-800 text-lg">{contact.name}</p>
                  {contact.address && <p className="text-xs text-gray-500 mt-1">{contact.address}</p>}
                </div>
                <div className="flex flex-col items-end">
                  <a href={`tel:${contact.number.replace(/\s/g,'')}`} className="text-xl font-mono font-bold text-red-600 hover:text-red-700">
                    {contact.number}
                  </a>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider">Gọi ngay</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default InfoSection;
