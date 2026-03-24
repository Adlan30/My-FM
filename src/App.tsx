/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  ShoppingCart, 
  Accessibility, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Plus, 
  Minus, 
  X, 
  CheckCircle2, 
  QrCode,
  Info,
  Leaf,
  Zap,
  HeartHandshake,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Farm, CartItem } from './types';
import { FARMS, PRODUCTS } from './constants';

// --- Components ---

const Badge = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${className}`}>
    {children}
  </span>
);

export default function App() {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'Organic'>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [marketOpen, setMarketOpen] = useState(true);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'All' || (activeFilter === 'Organic' && p.isOrganic);
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, activeFilter]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={`min-h-screen font-sans ${isHighContrast ? 'high-contrast' : ''}`}>
      {/* Global Navigation (Sticky) */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <h1 className="text-xl font-display font-bold text-emerald-600 tracking-tight flex items-center gap-2">
              <Leaf className="w-6 h-6" />
              LocalHarvest
            </h1>
            
            <div className="hidden md:flex items-center gap-3 px-3 py-1.5 bg-slate-50 rounded-full border border-slate-100">
              <div className={`w-2 h-2 rounded-full ${marketOpen ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-xs font-medium text-slate-600">
                Market is {marketOpen ? 'Open' : 'Closed'}
              </span>
              <button 
                onClick={() => setMarketOpen(!marketOpen)}
                className="text-[10px] uppercase font-bold text-slate-400 hover:text-emerald-600 transition-colors"
              >
                Toggle
              </button>
            </div>
          </div>

          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Search organic, pickup today..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsHighContrast(!isHighContrast)}
              className={`p-2 rounded-xl transition-colors ${isHighContrast ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
              title="Accessibility Toggle"
            >
              <Accessibility className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 bg-emerald-50 text-emerald-700 rounded-xl hover:bg-emerald-100 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-emerald-900 text-white p-8 md:p-16">
          <div className="relative z-10 max-w-2xl space-y-6">
            <Badge className="bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
              Fresh from the field
            </Badge>
            <h2 className="text-4xl md:text-6xl font-display font-bold leading-[1.1]">
              Fresh Local Goods.<br />One Checkout. <span className="text-emerald-400">Zero Lines.</span>
            </h2>
            <p className="text-emerald-100/80 text-lg max-w-md">
              Support your local farmers and get the freshest ingredients delivered to your car or picked up in seconds.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-3 bg-white text-emerald-900 font-bold rounded-xl hover:bg-emerald-50 transition-colors flex items-center gap-2">
                Shop Now <ArrowRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-4 text-sm font-medium text-emerald-200">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  100% Local
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Eco-Friendly
                </div>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&q=80&w=800" 
              alt="Fresh produce"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button 
            onClick={() => setActiveFilter('All')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${activeFilter === 'All' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            All Products
          </button>
          <button 
            onClick={() => setActiveFilter('Organic')}
            className={`px-4 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2 ${activeFilter === 'Organic' ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
          >
            <Leaf className="w-4 h-4" />
            Organic Only
          </button>
        </div>

        {/* The Speed Row (Caleb) */}
        <section className="space-y-6">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-widest text-xs">
                <Zap className="w-4 h-4" />
                Speed Row
              </div>
              <h3 className="text-2xl font-display font-bold">Order your weekly essentials in 2 taps</h3>
            </div>
            <button className="text-sm font-bold text-emerald-600 flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.slice(0, 3).map(product => (
              <ProductCard key={product.id} product={product} onAdd={() => addToCart(product)} />
            ))}
          </div>
        </section>

        {/* The Trust Row (Maria) */}
        <section className="space-y-6">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-amber-600 font-bold uppercase tracking-widest text-xs">
                <Info className="w-4 h-4" />
                Trust Row
              </div>
              <h3 className="text-2xl font-display font-bold">New at the Market: Just Harvested</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.slice(3, 6).map(product => (
              <ProductCard key={product.id} product={product} onAdd={() => addToCart(product)} showDetails />
            ))}
          </div>
        </section>

        {/* The Care Row (Robert) */}
        <section className="bg-slate-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-6">
            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-xs">
              <HeartHandshake className="w-4 h-4" />
              Care Row
            </div>
            <h3 className="text-3xl font-display font-bold">Curbside & Delivery: We do the heavy lifting</h3>
            <p className="text-slate-600 leading-relaxed">
              Need assistance? Our team is here to help. Order online and we'll bring your groceries right to your car, or choose home delivery for maximum convenience.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm">Curbside Pickup</div>
                <div className="text-xs text-slate-500">Designated loading zones</div>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-slate-200 space-y-2">
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="font-bold text-sm">Home Delivery</div>
                <div className="text-xs text-slate-500">Same-day service available</div>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600" 
              alt="Curbside service"
              className="w-full h-full object-cover rounded-2xl shadow-xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>
      </main>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-display font-bold flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-emerald-600" />
                  Unified Basket
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                    <ShoppingCart className="w-12 h-12 opacity-20" />
                    <p className="font-medium">Your basket is empty</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="text-emerald-600 font-bold hover:underline"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" referrerPolicy="no-referrer" />
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className="font-bold text-sm">{item.name}</h4>
                          <button onClick={() => removeFromCart(item.id)} className="text-slate-300 hover:text-red-500 transition-colors">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500">From {FARMS.find(f => f.id === item.farmId)?.name}</p>
                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center gap-3 bg-slate-50 rounded-lg px-2 py-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded transition-colors">
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded transition-colors">
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-bold text-emerald-600">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 space-y-4 bg-slate-50/50">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Subtotal</span>
                    <span className="text-2xl font-display font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-[0.98]"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-display font-bold">Frictionless Checkout</h2>
                <button onClick={() => setIsCheckoutOpen(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Step 1: Multi-Vendor Summary */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm uppercase tracking-wider">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-[10px]">1</span>
                    Multi-Vendor Summary
                  </div>
                  <div className="space-y-3">
                    {Array.from(new Set(cart.map(item => item.farmId))).map(farmId => {
                      const farm = FARMS.find(f => f.id === farmId);
                      const farmItems = cart.filter(item => item.farmId === farmId);
                      return (
                        <div key={farmId} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                          <div className="flex items-center gap-2 mb-2">
                            <img src={farm?.image} className="w-6 h-6 rounded-full object-cover" referrerPolicy="no-referrer" />
                            <span className="font-bold text-sm">{farm?.name}</span>
                          </div>
                          <div className="space-y-1">
                            {farmItems.map(item => (
                              <div key={item.id} className="flex justify-between text-xs text-slate-600">
                                <span>{item.quantity}x {item.name}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Pickup Selection */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm uppercase tracking-wider">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-[10px]">2</span>
                    Pickup/Delivery Selection
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button className="p-4 rounded-2xl border-2 border-emerald-600 bg-emerald-50 text-left space-y-2">
                      <div className="flex items-center justify-between">
                        <Zap className="w-5 h-5 text-emerald-600" />
                        <Badge className="bg-emerald-600 text-white">Fastest</Badge>
                      </div>
                      <div className="font-bold">Express QR Pickup</div>
                      <div className="text-xs text-slate-500">Scan at stall, no waiting.</div>
                    </button>
                    <button className="p-4 rounded-2xl border-2 border-slate-100 hover:border-emerald-200 transition-all text-left space-y-2">
                      <div className="flex items-center justify-between">
                        <MapPin className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="font-bold">Curbside Loading</div>
                      <div className="text-xs text-slate-500">We bring it to your car.</div>
                    </button>
                  </div>
                </div>

                {/* Step 3: Payment */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm uppercase tracking-wider">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-[10px]">3</span>
                    One-Click Payment
                  </div>
                  <div className="flex flex-col gap-3">
                    <button className="w-full py-4 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors">
                      Pay with Apple Pay
                    </button>
                    <button className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors">
                      Complete Order • ${cartTotal.toFixed(2)}
                    </button>
                  </div>
                </div>

                {/* QR Code Simulation (Post-Purchase Preview) */}
                <div className="p-6 bg-slate-50 rounded-3xl flex flex-col items-center text-center space-y-4">
                  <div className="w-32 h-32 bg-white p-2 rounded-2xl shadow-sm flex items-center justify-center">
                    <QrCode className="w-full h-full text-slate-900" />
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold">Your Express Pass</div>
                    <p className="text-xs text-slate-500 max-w-[200px]">Show this at any vendor stall for instant pickup.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-100 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h4 className="font-display font-bold text-emerald-600 flex items-center gap-2">
              <Leaf className="w-5 h-5" />
              LocalHarvest
            </h4>
            <p className="text-sm text-slate-500">Connecting communities with fresh, local produce through frictionless technology.</p>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-sm">Market</h5>
            <ul className="text-sm text-slate-500 space-y-2">
              <li><a href="#" className="hover:text-emerald-600">Find a Stall</a></li>
              <li><a href="#" className="hover:text-emerald-600">Vendor Stories</a></li>
              <li><a href="#" className="hover:text-emerald-600">Sustainability</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-sm">Support</h5>
            <ul className="text-sm text-slate-500 space-y-2">
              <li><a href="#" className="hover:text-emerald-600">Accessibility</a></li>
              <li><a href="#" className="hover:text-emerald-600">Curbside Help</a></li>
              <li><a href="#" className="hover:text-emerald-600">Contact Us</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-sm">Join Us</h5>
            <p className="text-xs text-slate-500">Are you a farmer? Join our marketplace and reach more customers.</p>
            <button className="text-sm font-bold text-emerald-600 hover:underline">Become a Vendor</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 LocalHarvest Marketplace. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-600">Privacy Policy</a>
            <a href="#" className="hover:text-slate-600">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- Sub-components ---

interface ProductCardProps {
  product: Product;
  onAdd: () => void;
  showDetails?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd, showDetails = false }) => {
  const farm = FARMS.find(f => f.id === product.farmId);
  const pickedDate = new Date(product.pickedAt);
  const isLowStock = product.stock < 10;

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-emerald-500/5 transition-all"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {product.isOrganic && (
            <Badge className="bg-emerald-500 text-white shadow-sm">Organic</Badge>
          )}
          {product.isGlutenFree && (
            <Badge className="bg-amber-500 text-white shadow-sm">GF</Badge>
          )}
        </div>
        {isLowStock && (
          <div className="absolute bottom-3 right-3">
            <Badge className="bg-red-500 text-white shadow-sm">Only {product.stock} left</Badge>
          </div>
        )}
      </div>

      <div className="p-5 space-y-4">
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{product.name}</h4>
            <span className="font-display font-bold text-emerald-600">${product.price.toFixed(2)}<span className="text-[10px] text-slate-400 font-normal">/{product.unit}</span></span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <img src={farm?.image} className="w-4 h-4 rounded-full object-cover" referrerPolicy="no-referrer" />
            <span>{farm?.name}</span>
            <span className="text-slate-300">•</span>
            <span>{farm?.location}</span>
          </div>
        </div>

        {showDetails && (
          <div className="space-y-3 pt-2 border-t border-slate-50">
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Clock className="w-3 h-3" />
              Picked {pickedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} today
            </div>
            <p className="text-xs text-slate-500 line-clamp-2">{product.description}</p>
          </div>
        )}

        <button 
          onClick={onAdd}
          className="w-full py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
        >
          <Plus className="w-4 h-4" />
          Add to Basket
        </button>
      </div>
    </motion.div>
  );
}
