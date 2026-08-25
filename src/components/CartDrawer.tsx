import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, Utensils, Receipt, MessageSquarePlus, Sparkles } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onConfirmOrder: (paymentMethod: string, orderType: 'Dine-In' | 'Takeaway', chefNote: string) => void;
  tableNumber: string;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onConfirmOrder,
  tableNumber
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'Counter Cash' | 'UPI / Digital Card' | 'Express Wallet'>('UPI / Digital Card');
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway'>('Dine-In');
  const [chefNote, setChefNote] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const tax = Math.round(subtotal * 0.05); // 5% cafeteria tax
  const total = subtotal + tax;

  const chefPillSuggestions = [
    'Less Sugar 🍬',
    'Extra Hot ☕',
    'No Ice 🧊',
    'Extra Chocolate Sauce 🍫',
    'Mild Spice 🌿',
    'Serve Warm 🥐'
  ];

  const handleAddPresetNote = (noteText: string) => {
    if (chefNote.includes(noteText)) return;
    setChefNote((prev) => (prev ? `${prev}, ${noteText}` : noteText));
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/85 backdrop-blur-md flex justify-end transition-opacity duration-300">
      <div className="w-full max-w-md bg-slate-900 border-l border-amber-500/30 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-5 bg-slate-950/90 border-b border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100 font-serif">Your Order Tray</h2>
              <p className="text-xs text-slate-400">
                {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} selected • {tableNumber}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Items List & Chef Notes */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
              <div className="w-16 h-16 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center mb-4 text-slate-500">
                <Receipt className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-200 mb-1">Your Tray is Empty</h3>
              <p className="text-xs text-slate-400 max-w-xs mb-6">
                Browse our 38 delicious drinks, ice creams, milkshakes, desserts, and pastries to add items.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-400 transition-colors"
              >
                Browse Cafeteria Menu
              </button>
            </div>
          ) : (
            <>
              {/* Order Mode Toggle */}
              <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-1.5 rounded-xl border border-slate-800">
                <button
                  onClick={() => setOrderType('Dine-In')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    orderType === 'Dine-In'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Utensils className="w-3.5 h-3.5" /> Dine-In ({tableNumber})
                </button>
                <button
                  onClick={() => setOrderType('Takeaway')}
                  className={`py-2 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 ${
                    orderType === 'Takeaway'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5" /> Takeaway Pick-up
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {cartItems.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="bg-slate-800/80 border border-slate-700/70 rounded-xl p-3 flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-lg object-cover bg-slate-950"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-100 truncate">{item.name}</h4>
                      <div className="text-xs text-amber-400 font-bold mt-0.5">
                        ₹{item.price} each
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-700 px-2 py-1 rounded-lg">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-slate-400 hover:text-amber-400 p-0.5"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold text-amber-300 min-w-[16px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-slate-400 hover:text-amber-400 p-0.5"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Line Total in Rupees */}
                    <div className="text-right min-w-[55px]">
                      <div className="text-xs font-black text-slate-100">
                        ₹{item.price * quantity}
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-slate-500 hover:text-red-400 mt-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chef Notes & Taste Preferences Section */}
              <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-amber-500/25 space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <MessageSquarePlus className="w-4 h-4 text-amber-400" />
                    <span>Notes & Taste Preferences for the Chef</span>
                  </label>
                  <Sparkles className="w-3.5 h-3.5 text-amber-400/60" />
                </div>

                {/* Preset Suggestion Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {chefPillSuggestions.map((pill) => (
                    <button
                      key={pill}
                      type="button"
                      onClick={() => handleAddPresetNote(pill)}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] font-semibold text-slate-300 rounded-lg transition-colors"
                    >
                      + {pill}
                    </button>
                  ))}
                </div>

                <textarea
                  value={chefNote}
                  onChange={(e) => setChefNote(e.target.value)}
                  placeholder="e.g. Less sugar in drink, make lava cake extra warm, no whipped cream..."
                  className="w-full h-16 p-2.5 bg-slate-900 border border-slate-700/80 rounded-xl text-slate-200 text-xs placeholder-slate-500 focus:outline-none focus:border-amber-400/80 resize-none"
                />
              </div>

              {/* Payment Method Selector */}
              <div className="pt-1">
                <label className="text-xs font-bold text-slate-300 block mb-2">Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Counter Cash', 'UPI / Digital Card', 'Express Wallet'] as const).map((method) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      className={`p-2 text-[11px] font-bold rounded-lg border text-center transition-all ${
                        paymentMethod === method
                          ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                          : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:border-slate-600'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer / Total & Checkout */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-slate-950/95 border-t border-slate-800 space-y-3">
            {/* Price Calculations in Rupees */}
            <div className="space-y-1.5 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-slate-200 font-semibold">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Cafeteria Tax (5%)</span>
                <span className="text-slate-200 font-semibold">₹{tax}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-amber-300 pt-2 border-t border-slate-800">
                <span>Total Money Amount</span>
                <span className="text-lg text-amber-400 font-black font-mono">₹{total}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={onClearCart}
                className="p-3 text-slate-400 hover:text-red-400 bg-slate-800 border border-slate-700 rounded-xl transition-colors"
                title="Clear entire cart"
              >
                <Trash2 className="w-5 h-5" />
              </button>

              <button
                onClick={() => onConfirmOrder(paymentMethod, orderType, chefNote)}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3.5 px-5 rounded-xl shadow-lg shadow-amber-500/25 active:scale-[0.98] transition-all text-sm uppercase tracking-wide"
              >
                <span>Confirm & Generate Digital Bill</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
