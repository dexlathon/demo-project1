import { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Navbar } from './components/Navbar';
import { CategoryNav } from './components/CategoryNav';
import { ItemCard } from './components/ItemCard';
import { CartDrawer } from './components/CartDrawer';
import { DigitalBillModal } from './components/DigitalBillModal';
import { ItemDetailModal } from './components/ItemDetailModal';
import { CAFETERIA_ITEMS, CATEGORIES } from './data/cafeteriaData';
import type { CafeteriaItem, CartItem, CategoryType, OrderReceipt } from './types';
import { Sparkles, Utensils, ShieldCheck, Clock, Layers } from 'lucide-react';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedItemForModal, setSelectedItemForModal] = useState<CafeteriaItem | null>(null);
  const [tableNumber, setTableNumber] = useState('T-04');
  const [orderReceipt, setOrderReceipt] = useState<OrderReceipt | null>(null);
  const [isBillModalOpen, setIsBillModalOpen] = useState(false);

  // Filter items based on category and search query
  const filteredItems = useMemo(() => {
    return CAFETERIA_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Category counts for badges
  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryType, number> = {
      all: CAFETERIA_ITEMS.length,
      drinks: 0,
      icecreams: 0,
      milkshakes: 0,
      desserts: 0,
      pastries: 0
    };

    CAFETERIA_ITEMS.forEach((item) => {
      if (counts[item.category] !== undefined) {
        counts[item.category]++;
      }
    });

    return counts;
  }, []);

  // Cart helper statistics
  const cartCount = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.quantity, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return cart.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  }, [cart]);

  // Cart operations
  const handleAddToCart = (item: CafeteriaItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.item.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Order Confirmation & Bill Generation with Chef Note
  const handleConfirmOrder = (paymentMethod: string, orderType: 'Dine-In' | 'Takeaway', chefNote: string) => {
    if (cart.length === 0) return;

    const subtotal = cartTotal;
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + tax;

    // Generate random 4-digit token
    const token = `#CAF-${Math.floor(1000 + Math.random() * 9000)}`;

    const newReceipt: OrderReceipt = {
      tokenNumber: token,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      subtotal,
      tax,
      discount: 0,
      total,
      paymentMethod,
      customerType: orderType,
      chefNote: chefNote.trim() || undefined
    };

    setOrderReceipt(newReceipt);
    setIsCartOpen(false);
    setIsBillModalOpen(true);

    // Fire celebration confetti!
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  const handleNewOrder = () => {
    setCart([]);
    setOrderReceipt(null);
    setIsBillModalOpen(false);
  };

  return (
    <div className="min-h-screen ambient-glow-bg text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={() => setIsCartOpen(true)}
        tableNumber={tableNumber}
        setTableNumber={setTableNumber}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        
        {/* Hero Section */}
        <section className="relative my-6 rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900/90 via-amber-950/40 to-rose-950/30 border border-amber-500/30 shadow-2xl p-6 sm:p-10 backdrop-blur-xl">
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 rounded-full bg-gradient-to-br from-amber-500/20 via-rose-500/10 to-transparent blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/40 text-amber-300 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Premium Gourmet Cafeteria</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-100 font-serif leading-tight mb-3">
              Handcrafted Drinks, Gelatos & Bakery Delights
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              Explore our menu of <strong className="text-amber-400">38 gourmet items</strong> across Drinks, Ice Creams, Milkshakes, Desserts, and Pastries. Add custom instructions for the chef and generate your instant Digital Order Token Bill.
            </p>

            <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-300">
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80">
                <Utensils className="w-4 h-4 text-amber-400" />
                <span>38 Menu Items</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80">
                <Layers className="w-4 h-4 text-rose-400" />
                <span>5 Core Categories</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Instant Digital Token</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-700/80">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>Express Kitchen Pickup</span>
              </div>
            </div>
          </div>
        </section>

        {/* Category Buttons Navigation */}
        <CategoryNav
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          categoryCounts={categoryCounts}
        />

        {/* Active Category Heading */}
        <div className="flex items-center justify-between mt-6 mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-100 font-serif capitalize">
              {activeCategory === 'all'
                ? 'All Cafeteria Items (38)'
                : `${CATEGORIES.find((c) => c.id === activeCategory)?.label} (${filteredItems.length})`}
            </h3>
            <p className="text-xs text-slate-400">
              {searchQuery ? `Search results for "${searchQuery}"` : 'Select any item to add to your order tray'}
            </p>
          </div>

          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-amber-400 hover:underline"
            >
              Reset Search Filter
            </button>
          )}
        </div>

        {/* Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-12 text-center text-slate-400 my-8">
            <div className="text-4xl mb-3">🔍</div>
            <h4 className="text-base font-bold text-slate-200 mb-1">No items found</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-4">
              We couldn't find any items matching your search or category filter.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-400 transition-colors"
            >
              Show All 38 Items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => {
              const inCart = cart.find((ci) => ci.item.id === item.id);
              const qty = inCart ? inCart.quantity : 0;

              return (
                <ItemCard
                  key={item.id}
                  item={item}
                  quantityInCart={qty}
                  onAddToCart={handleAddToCart}
                  onRemoveFromCart={handleRemoveFromCart}
                  onSelectItem={setSelectedItemForModal}
                />
              );
            })}
          </div>
        )}

      </main>

      {/* Floating Bottom Cart Bar (for Mobile & Quick Action) */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 z-30 md:hidden">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black p-4 rounded-2xl shadow-2xl flex items-center justify-between shadow-amber-500/25 active:scale-95 transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="bg-slate-950 text-amber-300 w-7 h-7 rounded-lg text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
              <span className="text-sm uppercase tracking-wide">View Order Tray</span>
            </div>
            <span className="text-base font-mono font-black">₹{cartTotal} →</span>
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 backdrop-blur-lg py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-bold text-slate-400 font-serif text-sm">Aura Cafeteria Express</p>
          <p>Serving 38 Signature Drinks, Ice Creams, Milkshakes, Desserts & Pastries</p>
          <p className="text-[11px] text-slate-600">© 2026 Aura Cafeteria. All rights reserved.</p>
        </div>
      </footer>

      {/* Modals and Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onConfirmOrder={handleConfirmOrder}
        tableNumber={tableNumber}
      />

      <DigitalBillModal
        isOpen={isBillModalOpen}
        receipt={orderReceipt}
        onClose={() => setIsBillModalOpen(false)}
        onNewOrder={handleNewOrder}
      />

      <ItemDetailModal
        item={selectedItemForModal}
        quantityInCart={
          selectedItemForModal
            ? cart.find((ci) => ci.item.id === selectedItemForModal.id)?.quantity || 0
            : 0
        }
        onClose={() => setSelectedItemForModal(null)}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
      />

    </div>
  );
}

export default App;
