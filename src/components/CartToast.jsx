import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartToast() {
  const { toastConfig } = useCart();

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {toastConfig.isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="glass bg-black/80 backdrop-blur-xl border border-accent-cyan/30 p-4 rounded-2xl shadow-[0_10px_40px_rgba(34,211,238,0.2)] flex items-center gap-4 max-w-sm pointer-events-auto"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-accent-cyan to-accent-purple p-0.5 flex-shrink-0">
              <div className="w-full h-full bg-black rounded-[10px] flex items-center justify-center">
                <Check className="w-5 h-5 text-accent-cyan" />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-400 font-medium mb-0.5 uppercase tracking-wider text-[10px]">Added to Bag</p>
              <p className="text-white font-semibold truncate text-sm">{toastConfig.productName}</p>
            </div>
            
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
              <img src={toastConfig.productImage} alt="Product" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
