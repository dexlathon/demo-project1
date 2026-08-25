import React from 'react';
import { CATEGORIES } from '../data/cafeteriaData';
import type { CategoryType } from '../types';

interface CategoryNavProps {
  activeCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  categoryCounts: Record<CategoryType, number>;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  categoryCounts
}) => {
  return (
    <section className="py-6 my-2">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif flex items-center gap-2">
            Categories <span>✨</span>
          </h2>
          <p className="text-xs text-slate-400">Select a category to filter cafeteria items</p>
        </div>
        <span className="text-xs font-medium text-amber-400/90 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
          15 Items Available
        </span>
      </div>

      {/* Category Pills Slider / Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          const count = categoryCounts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`group relative flex flex-col items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-b from-amber-500/20 to-amber-600/10 border-amber-400 text-amber-300 shadow-lg shadow-amber-500/10 scale-[1.02] ring-1 ring-amber-400/40'
                  : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600 hover:text-white'
              }`}
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                {cat.icon}
              </div>

              <div className="text-center">
                <div className="text-sm font-bold tracking-tight">{cat.label}</div>
                <div className={`text-[11px] font-medium mt-0.5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`}>
                  {count} {count === 1 ? 'item' : 'items'}
                </div>
              </div>

              {isActive && (
                <div className="absolute -bottom-1 w-8 h-1 bg-amber-400 rounded-full shadow-sm shadow-amber-400" />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};
