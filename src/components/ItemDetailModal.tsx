import React from 'react';
import { X, Star, Clock, Flame, Plus, Minus, Check, ShieldCheck } from 'lucide-react';
import type { CafeteriaItem } from '../types';

interface ItemDetailModalProps {
  item: CafeteriaItem | null;
  quantityInCart: number;
  onClose: () => void;
  onAddToCart: (item: CafeteriaItem) => void;
  onRemoveFromCart: (itemId: string) => void;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  item,
  quantityInCart,
  onClose,
  onAddToCart,
  onRemoveFromCart
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/70 text-slate-300 hover:text-white hover:bg-slate-900 flex items-center justify-center backdrop-blur-md border border-slate-700 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 w-full bg-slate-950">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />

          {/* Badges */}
          <div className="absolute bottom-4 left-6 flex items-center gap-2">
            {item.badge && (
              <span className="px-3 py-1 text-xs font-extrabold uppercase bg-amber-500 text-slate-950 rounded-xl shadow-lg">
                {item.badge}
              </span>
            )}
            {item.isVegetarian && (
              <span className="px-3 py-1 text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-xl backdrop-blur-md">
                🌱 Vegetarian
              </span>
            )}
          </div>
        </div>

        {/* Details Content */}
        <div className="p-6 space-y-5 text-slate-200">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-2xl font-extrabold text-slate-100 font-serif leading-tight">
                {item.name}
              </h3>
              <div className="text-2xl font-black text-amber-400 font-mono">
                ₹{item.price}
              </div>
            </div>

            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 bg-slate-800/60 p-3 rounded-2xl border border-slate-700/60 text-center">
            <div>
              <div className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Rating
              </div>
              <div className="text-sm font-bold text-slate-100 mt-0.5">{item.rating} / 5.0</div>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
                <Flame className="w-3.5 h-3.5 text-orange-400" /> Energy
              </div>
              <div className="text-sm font-bold text-slate-100 mt-0.5">{item.calories} kcal</div>
            </div>

            <div>
              <div className="text-[11px] text-slate-400 font-medium flex items-center justify-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" /> Prep Time
              </div>
              <div className="text-sm font-bold text-slate-100 mt-0.5">{item.prepTime}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-amber-500/5 border border-amber-500/20 p-3 rounded-xl">
            <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>Prepared fresh to order using premium artisanal ingredients by our cafeteria chefs.</span>
          </div>

          {/* Add / Select Action */}
          <div className="pt-2">
            {quantityInCart === 0 ? (
              <button
                onClick={() => onAddToCart(item)}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3.5 px-6 rounded-2xl shadow-xl shadow-amber-500/20 active:scale-[0.98] transition-all text-sm uppercase tracking-wide"
              >
                <Plus className="w-5 h-5 stroke-[3]" />
                <span>Select & Add to Cart (₹{item.price})</span>
              </button>
            ) : (
              <div className="flex items-center justify-between bg-amber-500/10 border-2 border-amber-400/50 rounded-2xl p-2">
                <button
                  onClick={() => onRemoveFromCart(item.id)}
                  className="w-10 h-10 rounded-xl bg-slate-800 text-amber-300 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors font-extrabold"
                >
                  <Minus className="w-5 h-5 stroke-[3]" />
                </button>

                <div className="flex items-center gap-2 text-amber-300 font-extrabold text-base">
                  <Check className="w-5 h-5 text-emerald-400" />
                  <span>{quantityInCart} Selected in Cart</span>
                </div>

                <button
                  onClick={() => onAddToCart(item)}
                  className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 flex items-center justify-center transition-colors font-extrabold shadow-md"
                >
                  <Plus className="w-5 h-5 stroke-[3]" />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
