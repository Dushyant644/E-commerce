import { motion } from 'framer-motion';
import Button from './Button';
import { Sparkles } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative gradient backgrounds */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 via-luxury-bg to-accent-cyan/20 opacity-80" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-cyan/30 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-purple/30 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass border border-white/10 rounded-[3rem] p-8 md:p-16 text-center shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative"
        >
          {/* Subtle noise texture overlay if needed, currently using glass */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-16 h-16 mx-auto bg-gradient-to-br from-accent-cyan to-accent-purple rounded-full flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(34,211,238,0.5)]"
          >
            <Sparkles className="w-8 h-8 text-black" />
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
            The <span className="text-gradient">Midnight</span> Collection
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 font-light mb-10 max-w-2xl mx-auto">
            Experience uncompromised luxury. Enjoy exclusive early access and complimentary worldwide shipping on all orders over $1,500.
          </p>

          <Button variant="primary" href="/#collection" className="uppercase tracking-widest text-sm px-10">
            Unlock Access
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
