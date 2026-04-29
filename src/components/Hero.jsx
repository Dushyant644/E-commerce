import { motion } from 'framer-motion';
import Button from './Button';

export default function Hero() {
  return (
    <div className="relative h-[80vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background glowing elements */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent-purple/20 rounded-full blur-[120px] -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-cyan/20 rounded-full blur-[120px]"></div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          Elevate Your <span className="text-gradient">Style</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light"
        >
          Discover curated collections of premium fashion designed for the modern connoisseur. Experience luxury redefined.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <Button variant="primary" href="#collection">
            Shop Now
          </Button>
          <Button variant="outline" href="/#explore">
            Explore Collection
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
