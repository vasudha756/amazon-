
import React, { useState, useMemo } from 'react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Category, Product } from './types';
import { CartProvider, useCart } from './components/CartContext';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { ChatAssistant } from './components/ChatAssistant';

const Header: React.FC<{ onOpenCart: () => void }> = ({ onOpenCart }) => {
  const { totalItems } = useCart();
  
  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-gem text-xl"></i>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 hidden sm:block">
            LUMINA <span className="text-indigo-600">LUXE</span>
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#" className="hover:text-indigo-600 transition-colors">Shop</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Collections</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
          </div>
          
          <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

          <button 
            onClick={onOpenCart}
            className="relative p-2 text-slate-700 hover:text-indigo-600 transition-colors"
          >
            <i className="fa-solid fa-bag-shopping text-xl"></i>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-[450px] overflow-hidden rounded-3xl mb-12 bg-slate-900 group">
      <img 
        src="https://picsum.photos/seed/luxhero/1600/600" 
        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
        alt="Hero Banner"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
      <div className="relative h-full flex flex-col justify-center px-12 max-w-2xl text-white">
        <span className="bg-indigo-500/20 backdrop-blur-md text-indigo-300 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-6 w-fit border border-indigo-500/30">
          Season Finale Sale
        </span>
        <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
          Elegance in Every <span className="text-indigo-400">Detail.</span>
        </h2>
        <p className="text-slate-300 text-lg mb-8 max-w-md">
          Curated premium essentials powered by intelligent recommendations to elevate your lifestyle.
        </p>
        <button className="bg-white text-slate-900 px-8 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all active:scale-95 shadow-xl w-fit">
          Discover Now
        </button>
      </div>
    </section>
  );
};

const ShopContent: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="min-h-screen pb-20">
      <Header onOpenCart={() => setIsCartOpen(true)} />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        <HeroSection />

        <div className="mb-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
            <h2 className="text-3xl font-black text-slate-900">Featured Collections</h2>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                    activeCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'bg-white text-slate-500 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onViewDetails={setSelectedProduct} 
              />
            ))}
          </div>
        </div>

        {/* Newsletter Section */}
        <section className="bg-indigo-600 rounded-3xl p-12 text-center text-white shadow-2xl shadow-indigo-200">
          <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
          <p className="text-indigo-100 mb-8 max-w-xl mx-auto">Get exclusive access to new releases, limited drops, and member-only pricing delivered straight to your inbox.</p>
          <div className="max-w-md mx-auto flex gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-6 py-4 rounded-xl text-slate-900 focus:outline-none focus:ring-4 focus:ring-white/20"
            />
            <button className="bg-slate-900 text-white px-6 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
              Join Us
            </button>
          </div>
        </section>
      </main>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <ChatAssistant />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setSelectedProduct(null)}></div>
          <div className="relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="md:w-1/2 aspect-square md:aspect-auto">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>
            <div className="md:w-1/2 p-8 md:p-12">
              <span className="text-indigo-600 text-sm font-bold uppercase tracking-widest mb-2 block">{selectedProduct.category}</span>
              <h2 className="text-4xl font-black text-slate-900 mb-4">{selectedProduct.name}</h2>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-slate-900">${selectedProduct.price.toFixed(2)}</span>
                <div className="flex items-center text-amber-500 bg-amber-50 px-3 py-1 rounded-full text-sm font-bold">
                  <i className="fa-solid fa-star mr-1"></i>
                  {selectedProduct.rating}
                </div>
              </div>
              <p className="text-slate-500 mb-8 leading-relaxed text-lg">{selectedProduct.description}</p>
              
              <div className="mb-8">
                <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Key Features</h4>
                <ul className="grid grid-cols-1 gap-3">
                  {selectedProduct.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-slate-600">
                      <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center text-[10px]">
                        <i className="fa-solid fa-check"></i>
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-4">
                <AddToCartButton product={selectedProduct} />
                <button className="w-14 h-14 border border-slate-200 rounded-xl flex items-center justify-center text-slate-400 hover:text-pink-500 hover:border-pink-100 hover:bg-pink-50 transition-all">
                  <i className="fa-regular fa-heart text-xl"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6 text-white">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <i className="fa-solid fa-gem text-xl"></i>
              </div>
              <h1 className="text-2xl font-black tracking-tight">LUMINA <span className="text-indigo-400">LUXE</span></h1>
            </div>
            <p className="max-w-sm mb-8 leading-relaxed">
              Redefining premium retail with a curated selection of lifestyle essentials and cutting-edge artificial intelligence to guide your journey.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all"><i className="fa-brands fa-linkedin"></i></a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Our Catalog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Concierge</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 pt-16 mt-16 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2024 Lumina Luxe. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const AddToCartButton: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart } = useCart();
  return (
    <button 
      onClick={() => addToCart(product)}
      className="flex-grow bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl shadow-xl shadow-indigo-100 transition-all active:scale-95 flex items-center justify-center gap-3"
    >
      <i className="fa-solid fa-cart-shopping"></i>
      Add to Cart
    </button>
  );
}

const App: React.FC = () => {
  return (
    <CartProvider>
      <ShopContent />
    </CartProvider>
  );
};

export default App;
