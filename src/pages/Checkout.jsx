import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, CreditCard } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
      setTimeout(() => navigate('/'), 4000);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-12 text-center max-w-lg w-full"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            <CheckCircle2 className="w-24 h-24 text-accent-cyan mx-auto mb-6" />
          </motion.div>
          <h2 className="text-3xl font-bold mb-4">Payment Successful</h2>
          <p className="text-gray-400 font-light mb-8">Your luxury order is confirmed and will be dispatched shortly.</p>
          <p className="text-sm text-gray-500 animate-pulse">Redirecting to collection...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="pt-28 pb-24 max-w-4xl mx-auto px-4 sm:px-6 min-h-screen"
    >
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-4">Secure Checkout</h1>
        <div className="w-20 h-1 bg-accent-blue rounded-full mx-auto"></div>
      </div>

      <div className="glass rounded-3xl p-6 sm:p-12 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="flex items-center justify-center space-x-2 text-accent-cyan mb-10">
          <ShieldCheck className="w-6 h-6" />
          <span className="text-sm font-medium tracking-widest uppercase">256-bit Encrypted Payment</span>
        </div>

        <form onSubmit={handlePayment} className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b border-white/10 pb-2">Client Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required type="text" placeholder="First Name" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-cyan transition-colors" />
              <input required type="text" placeholder="Last Name" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-cyan transition-colors" />
            </div>
            <input required type="email" placeholder="Email Address" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-cyan transition-colors" />
            <input required type="text" placeholder="Shipping Address" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-cyan transition-colors" />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold border-b border-white/10 pb-2 flex items-center justify-between">
              <span>Payment Details</span>
              <CreditCard className="w-6 h-6 text-gray-500" />
            </h3>
            <input required type="text" placeholder="Card Number" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-purple transition-colors font-mono" />
            <div className="grid grid-cols-2 gap-4">
              <input required type="text" placeholder="MM/YY" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-purple transition-colors font-mono" />
              <input required type="text" placeholder="CVC" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-accent-purple transition-colors font-mono" />
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-col items-center">
            <div className="w-full flex justify-between text-xl mb-6">
              <span className="text-gray-400">Total to Pay</span>
              <span className="font-bold text-white">${totalPrice.toFixed(2)}</span>
            </div>
            
            <button 
              type="submit"
              disabled={isProcessing}
              className={`w-full py-4 font-bold text-lg rounded-xl flex items-center justify-center space-x-3 transition-all ${
                isProcessing 
                  ? 'bg-gray-800 text-gray-400 cursor-not-allowed' 
                  : 'bg-white text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transform hover:-translate-y-1'
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <span>Proceed to Payment</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
