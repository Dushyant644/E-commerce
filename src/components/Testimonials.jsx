import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Alexander Vance",
    role: "CEO, Vanguard Inc.",
    content: "The Obsidian Chronograph is a masterpiece. Its presence is undeniable, and the craftsmanship exceeds even the highest expectations from top Swiss houses.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Elena Rostova",
    role: "Creative Director",
    content: "I've never experienced silk quite like the Stellar Scarf. The subtle celestial pattern catches the light beautifully. A true staple of modern luxury.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "Architect",
    content: "The Valise weekender perfectly balances weight and durability. The carbon fiber chassis is practically indestructible yet impossibly light.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-luxury-bg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">A Legacy of <span className="text-accent-cyan">Excellence</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full mx-auto mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto font-light">Join the echelons of those who refuse to compromise on quality.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div 
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-3xl border border-white/5 relative group transition-all duration-300"
            >
              {/* Subtle hover glow behind the card */}
              <div className="absolute inset-0 bg-gradient-to-b from-accent-cyan/0 to-accent-purple/0 group-hover:from-accent-cyan/5 group-hover:to-accent-purple/5 rounded-3xl transition-colors duration-500 rounded-3xl pointer-events-none"></div>

              <div className="flex text-accent-cyan mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-gray-300 font-light leading-relaxed mb-8 italic">"{testimonial.content}"</p>
              
              <div className="flex items-center space-x-4 mt-auto border-t border-white/10 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="text-white font-medium">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
