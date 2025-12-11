import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, DollarSign, Phone, ChevronDown, ChevronUp, ExternalLink, Edit3, Save } from 'lucide-react';
import { DayPlan } from '../types';
import Checklist from './Checklist';

interface DayCardProps {
  data: DayPlan;
}

const DayCard: React.FC<DayCardProps> = ({ data }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [note, setNote] = useState('');
  const [isEditingNote, setIsEditingNote] = useState(false);

  useEffect(() => {
    const savedNote = localStorage.getItem(`note-${data.id}`);
    if (savedNote) setNote(savedNote);
  }, [data.id]);

  const handleSaveNote = () => {
    localStorage.setItem(`note-${data.id}`, note);
    setIsEditingNote(false);
  };

  return (
    <div id={data.id} className="mb-8 scroll-mt-24">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        {/* Header */}
        <div 
          className="bg-gradient-to-r from-teal-800 to-teal-900 p-6 text-white cursor-pointer flex justify-between items-center"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <div className="flex items-center gap-4">
            <div className="bg-white/10 p-3 rounded-lg backdrop-blur-sm">
              <span className="block text-2xl font-bold text-amber-400 text-center leading-none">{data.date.split('/')[0]}</span>
              <span className="block text-xs uppercase text-center mt-1">Dec</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{data.title}</h3>
              <p className="text-teal-200 text-sm flex items-center gap-2">
                 <span className="inline-block w-2 h-2 rounded-full bg-amber-400"></span> 
                 {data.highlight}
                 {data.weather && <span className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded-full">{data.weather}</span>}
              </p>
            </div>
          </div>
          {isExpanded ? <ChevronUp /> : <ChevronDown />}
        </div>

        {/* Content */}
        {isExpanded && (
          <div className="p-6">
            <div className="space-y-8">
              {data.sections.map((section, sIdx) => (
                <div key={sIdx} className="relative pl-8 border-l-2 border-gray-200">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-teal-500 border-2 border-white"></div>
                  <h4 className="text-sm font-bold text-amber-600 uppercase tracking-wider mb-4">{section.period}</h4>
                  
                  <div className="space-y-6">
                    {section.activities.map((activity, aIdx) => (
                      <div key={aIdx} className="bg-gray-50 rounded-xl p-5 hover:bg-teal-50/50 transition-colors">
                        <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                          <h5 className="font-bold text-gray-900 text-lg">{activity.title}</h5>
                          {activity.price && (
                            <span className="text-xs font-semibold bg-green-100 text-green-800 px-2 py-1 rounded flex items-center gap-1 whitespace-nowrap">
                              <DollarSign size={12} /> {activity.price}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                          {activity.time && (
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-teal-600" /> {activity.time}
                            </div>
                          )}
                          {activity.location && (
                            <a 
                              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activity.location + ' Shanghai')}`}
                              target="_blank"
                              rel="noreferrer"
                              className="flex items-center gap-2 text-blue-600 hover:underline"
                            >
                              <MapPin size={16} className="text-teal-600" /> {activity.location} <ExternalLink size={12}/>
                            </a>
                          )}
                          {activity.contact && (
                            <div className="flex items-center gap-2">
                              <Phone size={16} className="text-teal-600" /> 
                              <a href={`tel:${activity.contact.replace(/[^\d+]/g, '')}`} className="hover:text-teal-800 underline decoration-dotted">{activity.contact}</a>
                            </div>
                          )}
                        </div>

                        {activity.description && <p className="text-gray-700 mb-3 leading-relaxed">{activity.description}</p>}

                        {activity.notes && (
                          <div className="bg-amber-50 p-3 rounded-lg border border-amber-100 mb-3">
                            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                              {activity.notes.map((note, nIdx) => <li key={nIdx}>{note}</li>)}
                            </ul>
                          </div>
                        )}

                        {activity.links && (
                          <div className="flex gap-2 mb-3 flex-wrap">
                            {activity.links.map((link, lIdx) => (
                              <a 
                                key={lIdx} 
                                href={link.url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-bold text-teal-600 border border-teal-200 px-3 py-1 rounded-full hover:bg-teal-50 transition-colors"
                              >
                                {link.label} <ExternalLink size={10} />
                              </a>
                            ))}
                          </div>
                        )}

                        {activity.checklist && (
                          <Checklist 
                            id={`${data.id}-${sIdx}-${aIdx}`} 
                            items={activity.checklist} 
                            title="Cần chuẩn bị"
                            className="bg-white"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Editable Notes Section */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-bold text-gray-700 flex items-center gap-2">
                  <Edit3 size={18} className="text-teal-600"/> Ghi chú cá nhân
                </h4>
                {isEditingNote ? (
                  <button onClick={handleSaveNote} className="text-xs bg-teal-600 text-white px-3 py-1 rounded hover:bg-teal-700 flex items-center gap-1">
                    <Save size={12}/> Lưu
                  </button>
                ) : (
                  <button onClick={() => setIsEditingNote(true)} className="text-xs text-teal-600 hover:text-teal-800 underline">
                    Chỉnh sửa
                  </button>
                )}
              </div>
              {isEditingNote ? (
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Nhập ghi chú riêng cho ngày này..."
                  className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[100px]"
                />
              ) : (
                <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600 italic min-h-[60px] whitespace-pre-line border border-dashed border-gray-300">
                  {note || "Chưa có ghi chú nào..."}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DayCard;