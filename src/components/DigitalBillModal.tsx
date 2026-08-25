import React from 'react';
import { CheckCircle2, Printer, RefreshCw, X, Sparkles, Coffee, Clock, ChefHat } from 'lucide-react';
import type { OrderReceipt } from '../types';

interface DigitalBillModalProps {
  isOpen: boolean;
  receipt: OrderReceipt | null;
  onClose: () => void;
  onNewOrder: () => void;
}

export const DigitalBillModal: React.FC<DigitalBillModalProps> = ({
  isOpen,
  receipt,
  onClose,
  onNewOrder
}) => {
  if (!isOpen || !receipt) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-lg bg-slate-900 border border-amber-500/30 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        
        {/* Decorative Top Accent Bar */}
        <div className="h-3 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white bg-slate-800/80 p-2 rounded-xl border border-slate-700 transition-colors print:hidden"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Printable Receipt Container */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-200" id="digital-bill-printable">
          
          {/* Header & Token Announcement */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-1">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-2xl font-black text-slate-100 tracking-tight font-serif">
              Order Confirmed!
            </h2>
            <p className="text-xs text-slate-400">
              Thank you for ordering at Aura Cafeteria
            </p>
          </div>

          {/* Token Card */}
          <div className="bg-gradient-to-br from-amber-500/20 via-slate-800 to-slate-900 border-2 border-amber-400/50 rounded-2xl p-4 text-center relative overflow-hidden shadow-inner">
            <div className="absolute top-2 right-2 text-amber-400/20">
              <Sparkles className="w-12 h-12" />
            </div>
            
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400/90 mb-1">
              Digital Order Token Number
            </div>
            
            <div className="text-3xl sm:text-4xl font-black tracking-wider text-amber-300 font-mono py-1 drop-shadow-sm">
              {receipt.tokenNumber}
            </div>

            <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-300 mt-2 pt-2 border-t border-slate-700/60">
              <span className="flex items-center gap-1">
                <Coffee className="w-3.5 h-3.5 text-amber-400" />
                {receipt.customerType}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                {receipt.timestamp}
              </span>
            </div>
          </div>

          {/* Itemized Bill Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-800">
              <span>Selected Item</span>
              <div className="flex gap-6">
                <span>Qty</span>
                <span>Amount</span>
              </div>
            </div>

            <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
              {receipt.items.map(({ item, quantity }) => (
                <div key={item.id} className="flex items-center justify-between text-xs font-medium text-slate-300">
                  <div className="flex items-center gap-2 truncate pr-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                    <span className="font-bold text-slate-100 truncate">{item.name}</span>
                  </div>
                  
                  <div className="flex items-center gap-6 text-right font-mono flex-shrink-0">
                    <span className="text-slate-400 font-semibold">{quantity}x</span>
                    <span className="font-bold text-slate-200 w-16">₹{item.price * quantity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chef Note Display on Digital Bill */}
          {receipt.chefNote && (
            <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <ChefHat className="w-4 h-4" />
                <span>Chef Instructions & Taste Preferences:</span>
              </div>
              <p className="text-slate-300 italic pl-5">"{receipt.chefNote}"</p>
            </div>
          )}

          {/* Financial Breakdown in Rupees (₹) */}
          <div className="bg-slate-950/60 rounded-2xl p-4 border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span className="font-mono text-slate-200">₹{receipt.subtotal}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Cafeteria Tax (5%)</span>
              <span className="font-mono text-slate-200">₹{receipt.tax}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Payment Mode</span>
              <span className="font-semibold text-amber-300">{receipt.paymentMethod}</span>
            </div>

            <div className="pt-2 mt-2 border-t border-slate-800 flex justify-between items-center">
              <span className="text-sm font-extrabold text-slate-100">Total Money Amount</span>
              <span className="text-xl font-black text-amber-400 font-mono">
                ₹{receipt.total}
              </span>
            </div>
          </div>

          {/* Barcode Verification */}
          <div className="pt-2 text-center">
            <div className="font-mono text-xs text-slate-500 tracking-[0.3em] uppercase opacity-70">
              ||| |||| | ||||| ||| || |||||| | |||
            </div>
            <p className="text-[10px] text-slate-500 mt-1">
              Please present Token Number {receipt.tokenNumber} at the counter for your order.
            </p>
          </div>

          {/* Printable Action Buttons */}
          <div className="flex items-center gap-3 pt-2 print:hidden">
            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold py-3 px-4 rounded-xl border border-slate-700 transition-colors text-xs"
            >
              <Printer className="w-4 h-4 text-amber-400" />
              <span>Print Digital Bill</span>
            </button>

            <button
              onClick={onNewOrder}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black py-3 px-4 rounded-xl shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all text-xs"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Start New Order</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
