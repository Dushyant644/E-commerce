import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen"
    >
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Your Cart</h1>
        <div className="w-20 h-1 bg-accent-purple rounded-full"></div>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-20 glass rounded-3xl">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-500 mb-6" />
          <h2 className="text-2xl font-light text-gray-400 mb-8">Your cart is perfectly empty.</h2>
          <Link to="/" className="inline-block px-8 py-4 bg-white text-black font-semibold rounded-full hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1">
            Discover Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={item.id} 
                className="glass rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6 relative group"
              >
                <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-gray-800 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 w-full text-center sm:text-left">
                  <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                  <p className="text-accent-cyan text-sm uppercase tracking-wider mb-4">{item.category}</p>
                  <p className="text-2xl font-light">${(item.price * item.quantity).toFixed(2)}</p>
                </div>

                <div className="flex items-center space-x-4 bg-black/40 rounded-full p-2 border border-white/5">
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 hover:text-accent-cyan transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-4 text-center font-semibold">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 hover:text-accent-purple transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-4 right-4 sm:relative sm:top-0 sm:right-0 p-3 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="glass rounded-3xl p-8 sticky top-28">
              <h2 className="text-2xl font-bold mb-8">Order Summary</h2>
              
              <div className="space-y-4 text-gray-300 font-light mb-8">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-accent-cyan">Complimentary</span>
                </div>
                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span className="text-white">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t border-white/10 pt-6 mb-8 flex justify-between items-center">
                <span className="text-xl font-medium text-gray-400">Total</span>
                <span className="text-3xl font-bold text-white">${totalPrice.toFixed(2)}</span>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-gradient-to-r from-accent-cyan to-accent-blue text-black font-bold text-lg rounded-xl flex items-center justify-center space-x-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] transition-all transform hover:-translate-y-1"
              >
                <span>Checkout</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
