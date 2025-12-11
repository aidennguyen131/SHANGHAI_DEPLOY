
export interface ItineraryItem {
  time?: string;
  title: string;
  description?: string;
  location?: string;
  price?: string;
  contact?: string;
  notes?: string[];
  links?: { label: string; url: string }[];
  checklist?: string[];
}

export interface DayPlan {
  id: string;
  date: string;
  title: string;
  icon: string;
  highlight: string;
  weather?: string;
  sections: {
    period: 'Morning' | 'Lunch' | 'Afternoon' | 'Evening' | 'Night' | 'All Day';
    activities: ItineraryItem[];
  }[];
}

export interface CostCategory {
  category: string;
  budget: string;
  mid: string;
  luxury: string;
}

export interface EmergencyContact {
  name: string;
  number: string;
  address?: string;
}

export interface TipCategory {
  title: string;
  icon: string;
  color: string;
  items: string[];
}

export interface Phrase {
  cn: string;
  pinyin: string;
  vi: string;
}

export interface BookingGuideItem {
  title: string;
  content: string[];
}
