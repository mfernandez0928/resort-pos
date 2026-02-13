
import React from 'react';
import { ShoppingCart, Plus, Minus, Search, CreditCard, Wallet, UserCircle, Trash2 } from 'lucide-react';
// Fix: MOCK_PRODUCTS and MOCK_GUESTS are defined in constants.tsx, not types.ts
import { Product, OrderItem, View } from '../types';
import { MOCK_PRODUCTS } from '../constants';

interface OrderInterfaceProps {
  department: View;
}

const OrderInterface: React.FC<OrderInterfaceProps> = ({ department }) => {
  const [cart, setCart] = React.useState<OrderItem[]>([]);
  const [activeCategory, setActiveCategory] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = ['All', ...new Set(MOCK_PRODUCTS.map(p => p.category))];

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const total = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="flex h-[calc(100vh-80px)] overflow-hidden animate-in slide-in-from-bottom-4 duration-500">
      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto p-8 border-r border-gray-100">
        <div className="flex items-center justify-between mb-8 sticky top-0 bg-white/50 backdrop-blur-sm z-10 pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{department.charAt(0) + department.slice(1).toLowerCase()}</h2>
            <p className="text-sm text-gray-500">Select items to add to order</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search items..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-50 rounded-xl text-sm border-none ring-1 ring-gray-200 focus:ring-[#0A2647] outline-none"
            />
          </div>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat 
                  ? 'bg-[#0A2647] text-white' 
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-[#0A2647]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className="glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all group flex flex-col text-left"
            >
              <div className="h-40 w-full relative overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold text-[#0A2647]">
                  ${product.price}
                </div>
              </div>
              <div className="p-4 flex-1">
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">{product.category}</p>
                <h4 className="text-sm font-bold text-gray-900 line-clamp-2">{product.name}</h4>
              </div>
              <div className="p-4 pt-0">
                 <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-400">Stock: {product.stock}</span>
                    <Plus size={16} className="text-[#0A2647]" />
                 </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Panel */}
      <div className="w-96 bg-white flex flex-col shadow-2xl z-20">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart size={20} className="text-[#0A2647]" />
            <h3 className="font-bold text-gray-900">Current Order</h3>
          </div>
          <button onClick={() => setCart([])} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
            <Trash2 size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4 opacity-60">
              <ShoppingCart size={48} />
              <p className="text-sm font-medium">Cart is currently empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="flex items-center gap-4 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                <img src={item.product.image} className="w-12 h-12 rounded-xl object-cover" alt="" />
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-gray-900 truncate">{item.product.name}</h4>
                  <p className="text-xs text-gray-500">${item.product.price} × {item.quantity}</p>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-lg p-1 border">
                  <button onClick={() => updateQuantity(item.product.id, -1)} className="hover:bg-gray-50 p-1 rounded transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.product.id, 1)} className="hover:bg-gray-50 p-1 rounded transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-gray-50 rounded-t-3xl border-t space-y-4">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-500">
            <span>Service Charge (10%)</span>
            <span>${(total * 0.1).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-4">
            <span>Total</span>
            <span>${(total * 1.1).toFixed(2)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-4">
            <button className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-gray-200 hover:border-[#0A2647] hover:text-[#0A2647] transition-all">
              <CreditCard size={18} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Card</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white border border-gray-200 hover:border-[#0A2647] hover:text-[#0A2647] transition-all">
              <Wallet size={18} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Cash</span>
            </button>
            <button className="col-span-2 flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#0A2647] text-white hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-[#0A2647]/20 font-bold">
              <UserCircle size={20} />
              <span>Charge to Room</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderInterface;
