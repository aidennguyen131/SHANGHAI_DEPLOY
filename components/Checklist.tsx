import React, { useState, useEffect } from 'react';
import { CheckSquare, Square } from 'lucide-react';

interface ChecklistProps {
  id: string; // Unique ID for localstorage
  items: string[];
  title?: string;
  className?: string;
}

const Checklist: React.FC<ChecklistProps> = ({ id, items, title, className = '' }) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const saved = localStorage.getItem(`checklist-${id}`);
    if (saved) {
      setCheckedItems(JSON.parse(saved));
    }
  }, [id]);

  const toggleItem = (item: string) => {
    const newChecked = { ...checkedItems, [item]: !checkedItems[item] };
    setCheckedItems(newChecked);
    localStorage.setItem(`checklist-${id}`, JSON.stringify(newChecked));
  };

  return (
    <div className={`bg-white p-5 rounded-xl shadow-sm border border-gray-100 ${className}`}>
      {title && <h4 className="font-bold text-teal-800 mb-3 flex items-center gap-2">{title}</h4>}
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div 
            key={idx} 
            className="flex items-start gap-3 cursor-pointer group"
            onClick={() => toggleItem(item)}
          >
            <div className={`mt-0.5 transition-colors ${checkedItems[item] ? 'text-teal-600' : 'text-gray-300 group-hover:text-gray-400'}`}>
              {checkedItems[item] ? <CheckSquare size={20} /> : <Square size={20} />}
            </div>
            <span className={`text-sm transition-all ${checkedItems[item] ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Checklist;
