import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
      className="glass rounded-2xl overflow-hidden group flex flex-col"
    >
      <div className="relative h-64 overflow-hidden bg-gray-800">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-300"></div>
        
        {/* Quick add button floating on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button 
            onClick={() => addToCart(product)}
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white p-3 rounded-full hover:bg-accent-cyan hover:text-black hover:border-accent-cyan transition-all transform translate-y-4 group-hover:translate-y-0"
          >
            <ShoppingCart className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-accent-cyan text-xs font-semibold tracking-widest uppercase mb-2">{product.category}</p>
          <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
          <p className="text-gray-400 text-sm line-clamp-2">{product.description}</p>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-2xl font-light text-white">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="text-sm font-medium text-white hover:text-accent-cyan transition-colors"
          >
            Add to cart
          </button>
        </div>
      </div>
    </motion.div>
  );
}
