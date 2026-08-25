import React from 'react';
import { Plus, Minus, Star, Clock, Flame, Check } from 'lucide-react';
import type { CafeteriaItem } from '../types';

interface ItemCardProps {
  item: CafeteriaItem;
  quantityInCart: number;
  onAddToCart: (item: CafeteriaItem) => void;
  onRemoveFromCart: (itemId: string) => void;
  onSelectItem: (item: CafeteriaItem) => void;
}

export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  quantityInCart,
  onAddToCart,
  onRemoveFromCart,
  onSelectItem
}) => {
  return (
    <div className="group relative bg-slate-900/80 border border-slate-700/70 hover:border-amber-400/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1 backdrop-blur-md">
      {/* Image Banner */}
      <div 
        className="relative h-48 w-full overflow-hidden bg-slate-950 cursor-pointer"
        onClick={() => onSelectItem(item)}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {item.badge ? (
            <span className="px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider bg-amber-500 text-slate-950 rounded-lg shadow-md">
              {item.badge}
            </span>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-amber-300 border border-slate-700/60 text-xs font-bold shadow-md">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{item.rating}</span>
          </div>
        </div>

        {/* Price Tag Overlay in INR (₹) */}
        <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md border border-amber-400/40 px-3 py-1 rounded-xl text-amber-300 font-extrabold text-base shadow-lg">
          ₹{item.price}
        </div>

        {/* Prep Time */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] font-medium text-slate-300 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-800">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>{item.prepTime}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div 
            className="flex items-start justify-between gap-2 cursor-pointer mb-1"
            onClick={() => onSelectItem(item)}
          >
            <h3 className="text-base font-bold text-slate-100 group-hover:text-amber-300 transition-colors line-clamp-1">
              {item.name}
            </h3>
          </div>

          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
            {item.description}
          </p>

          <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400 mb-4">
            <span className="flex items-center gap-1">
              <Flame className="w-3 h-3 text-orange-400" />
              {item.calories} kcal
            </span>
            {item.isVegetarian && (
              <span className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                🌱 Veg
              </span>
            )}
          </div>
        </div>

        {/* Select / Add to Cart Action */}
        <div>
          {quantityInCart === 0 ? (
            <button
              onClick={() => onAddToCart(item)}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold py-2.5 px-4 rounded-xl shadow-md shadow-amber-500/15 active:scale-[0.98] transition-all"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Select Item</span>
            </button>
          ) : (
            <div className="flex items-center justify-between bg-amber-500/10 border border-amber-400/40 rounded-xl p-1">
              <button
                onClick={() => onRemoveFromCart(item.id)}
                className="w-8 h-8 rounded-lg bg-slate-800 text-amber-300 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors font-bold"
                title="Decrease quantity"
              >
                <Minus className="w-4 h-4 stroke-[3]" />
              </button>
              
              <div className="flex items-center gap-1 text-amber-300 font-extrabold text-sm px-2">
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{quantityInCart} Selected</span>
              </div>

              <button
                onClick={() => onAddToCart(item)}
                className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 flex items-center justify-center transition-colors font-bold shadow"
                title="Increase quantity"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
