import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import Testimonials from '../components/Testimonials';
import { products } from '../data/products';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-0"
    >
      <Hero />
      
      <div id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Curated Collection</h2>
            <div className="w-20 h-1 bg-accent-cyan rounded-full"></div>
          </div>
          <p className="hidden md:block text-gray-400 uppercase tracking-widest text-sm">Spring / Summer</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
      
      <PromoBanner />
      <Testimonials />
    </motion.div>
  );
}
