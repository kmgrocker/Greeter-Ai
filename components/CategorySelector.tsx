import React from 'react';
import { EventType } from '../types';
import { EVENT_CATEGORIES } from '../constants';

interface CategorySelectorProps {
  onSelect: (category: EventType) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ onSelect }) => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold text-slate-800 mb-2">What's the Occasion?</h2>
      <p className="text-slate-600 mb-8 max-w-2xl mx-auto">Select an event type to begin. We'll provide a tailored form and generate unique designs for you.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Fix: Render the icon component from constants. Destructured and aliased 'icon' to 'Icon' for JSX compatibility. */}
        {EVENT_CATEGORIES.map(({ id, name, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            className="group flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl border-2 border-slate-200 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-indigo-300"
          >
            <div className="w-16 h-16 mb-4 flex items-center justify-center text-indigo-600 group-hover:text-indigo-700 transition-colors">
              <Icon />
            </div>
            <span className="text-lg font-semibold text-slate-700 group-hover:text-indigo-800">{name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
